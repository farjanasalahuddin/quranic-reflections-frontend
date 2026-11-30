import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { ToastController } from "@ionic/angular";
import { catchError, EMPTY, filter, forkJoin, from, map, mergeMap, of, switchMap, take, tap, withLatestFrom } from "rxjs";
import { ModerationService } from "src/app/services/moderation.service";
import {
  loadReports, loadReportsSuccess, loadReportsFailure,
  loadAyahDetailsSuccess,
  moderateReflection,
  moderateReflectionSuccess,
  moderateReflectionFailure
} from "./moderation.action";
import { selectModerationState } from "./moderation.selector";
import { ReflectionsService } from "src/app/services/reflections.service";
import { selectSurahList } from "../surah/surah.selector";


@Injectable()
export class ModerationEffects {
    private actions$ = inject(Actions);
    private moderationService = inject(ModerationService);
    private reflectionsService = inject(ReflectionsService);
    private store = inject(Store);
    private toastController = inject(ToastController);
    private toastMessages: Record<string, string> = {
        [loadReportsFailure.type]: "Could not load reported reflections.",
    };

    loadReports$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadReports),
            switchMap(({ queue, page, size }) => {
                const request$ = queue === 'reported'
                ? this.moderationService.get_reports(page, size)
                : this.moderationService.get_unpublished(page, size).pipe(
                    map(res => ({
                        ...res,
                        items: res.items.map((r: any) => {
                            // console.log('held reflection', r);
                            return {
                                reflection_id: r.id,
                                reflection: r,
                                notes: r.moderation?.held_for ?? [],
                                reports: r.moderation?.total_reports ?? 0
                            };
                        })
                    }))
                );
                return request$.pipe(
                    map(response => loadReportsSuccess({ response })),
                    catchError(error => of(loadReportsFailure({ error })))
                );
            })
        )
    );


    loadAyahDetails$ = createEffect(() =>
    this.actions$.pipe(
        ofType(loadReportsSuccess),
        mergeMap(({ response }) =>
            from(response.items).pipe(
                filter(report => !!report.reflection?.surah_id && !!report.reflection?.ayah_id),
                mergeMap(report => {
                    const { surah_id, ayah_id } = report.reflection;

                    // forkJoin once per report
                    return forkJoin({
                        surah_name: this.store.select(selectSurahList).pipe(
                            filter(surahs => surahs?.length > 0),
                            take(1),
                            map(surahs => surahs.find(s => s.sura_no === surah_id)?.english_name ?? '')
                        ),
                        arabic_text: this.reflectionsService.get_ayah_quran_text(surah_id!, ayah_id!),
                        eng_translation: this.reflectionsService.get_ayah_eng_translation(surah_id!, ayah_id!)
                    }).pipe(
                        map(ayah => loadAyahDetailsSuccess({
                            reflection_id: report.reflection_id,
                            ayah
                        })),
                        catchError(() => EMPTY)
                    );
                })
            )
        )
    )
    );


    // approveReflection$ = createEffect(() =>
    //     this.actions$.pipe(
    //         ofType(approveReflection),
    //         mergeMap(({ reflectionId }) =>
    //             this.moderationService.approve_reflection(reflectionId).pipe(
    //                 map(() => approveReflectionSuccess({ reflectionId })),
    //                 catchError(error => of(approveReflectionFailure({ reflectionId, error })))
    //             )
    //         )
    //     )
    // );

    // rejectReflection$ = createEffect(() =>
    //     this.actions$.pipe(
    //         ofType(rejectReflection),
    //         mergeMap(({ reflectionId, reason }) =>
    //             this.moderationService.reject_reflection(reflectionId, reason).pipe(
    //                 map(() => rejectReflectionSuccess({ reflectionId })),
    //                 catchError(error => of(rejectReflectionFailure({ reflectionId, error })))
    //             )
    //         )
    //     )
    // );

    moderateReflection$ = createEffect(() =>
    this.actions$.pipe(
        ofType(moderateReflection),
        mergeMap(({ reflectionId, status, note }) =>
            this.moderationService.moderate_reflection(reflectionId, status, note).pipe(
                map(() => moderateReflectionSuccess({ reflectionId, status })),
                catchError(error => of(moderateReflectionFailure({ reflectionId, error })))
            )
        )
    )
    );


    // when the last card on a page is handled, load the next batch
    reloadWhenPageEmpty$ = createEffect(() =>
        this.actions$.pipe(
            // ofType(approveReflectionSuccess, rejectReflectionSuccess, moderateReflectionSuccess),
            ofType(moderateReflectionSuccess),
            withLatestFrom(this.store.select(selectModerationState)),
            filter(([, state]) => state.reports.length === 0 && state.total > 0),
            map(([, state]) => {
                const lastPage = Math.max(1, Math.ceil(state.total / state.size));
                return loadReports({ queue:state.queue, page: Math.min(state.page, lastPage), size: state.size });
            })
        )
    );

    showError$ = createEffect(() =>
        this.actions$.pipe(
            // ofType(loadReportsFailure, approveReflectionFailure, rejectReflectionFailure, moderateReflectionFailure),
            ofType(loadReportsFailure, moderateReflectionFailure),
            tap(async action => {
                const toast = await this.toastController.create({ 
                    message: this.toastMessages[action.type] ?? 'Something went wrong. Please try again.',
                    duration: 3000,
                    position: 'bottom',
                    icon: 'close-circle-outline',
                    color: 'danger'
                });
                await toast.present();
            })
        ),
        { dispatch: false }
    );
}