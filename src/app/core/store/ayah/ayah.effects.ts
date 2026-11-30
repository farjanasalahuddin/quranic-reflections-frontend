import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { ReflectionsService } from "src/app/services/reflections.service";
import { catchError, exhaustMap, switchMap, mergeMap, map, from, forkJoin, Observable, withLatestFrom, of, tap, filter } from "rxjs";
import { createReflection, createReflectionFailure, createReflectionSuccess, deleteReflection, deleteReflectionSuccess, deleteReflectionFailure, loadAyahDetailsSuccess, loadAyahReflections, loadAyahReflectionsSuccess, loadUpdatedAyahs, loadUpdatedAyahsSuccess, updateQuery, likeReflection, likeReflectionSuccess, likeReflectionFailure, unlikeReflection, unlikeReflectionSuccess, unlikeReflectionFailure, loadAyahReflectionsFailure, loadSingleReflection, reportReflection, reportReflectionSuccess, reportReflectionFailure, createReflectionPending } from "./ayah.actions";
import { Reflection, ReflectionResponse } from "../../models/reflection.model";
import { loadSurahInfo } from "../surah/surah.actions";
import { selectQuery } from "./ayah.selector";
import { AyahState } from "./ayah.reducer";
import { ToastController } from "@ionic/angular";
import { moderateReflection, moderateReflectionSuccess } from "../moderation/moderation.action";
// import { deleteReflectionFailure } from "../reflection/reflection.actions";


@Injectable()
export class AyahEffects {
    private actions$ =  inject(Actions);
    private reflectionService =  inject(ReflectionsService);
    private store = inject(Store<{ ayah: AyahState }>);
    private toastController = inject(ToastController);

    private toastMessages: Record<string, string> = {
        [reportReflectionSuccess.type]: "Reflection reported. We'll review it shortly.",
        [createReflectionSuccess.type]: "Reflection shared. Thank you for contributing.",
        [createReflectionPending.type]: "Reflection submitted. It will appear once it's been reviewed.",
    };

    private errorByStatus: Record<number, string> = {
        409: "You've already reported this reflection."
    };

    private loadReflectionsForAyahs(ayahs: any[]) {
      const reflectionRequests: Observable<ReflectionResponse>[] = ayahs.map((ayah: any) =>
        this.reflectionService.get_reflections_by_surah_ayah(ayah.surah_id, ayah.ayah_id)
      );
      return forkJoin(reflectionRequests);
    }

    private mapReflectionstoAyahs(ayahsWithArabicText: any[], reflectionResponses: ReflectionResponse[] ) {
      const ayahsWithReflections = ayahsWithArabicText.map(
        (ayah:any, index:number) => ({
          ...ayah,
          reflections: reflectionResponses[index].items.map((item: any) => item._source)
        })
      );
      return ayahsWithReflections;
    }

    loadUpdatedAyahs$ = createEffect(() =>
        this.actions$.pipe(
            ofType(updateQuery),
            withLatestFrom(this.store.select(selectQuery)),
            switchMap(([_, query]) => {
              const { filterText, queryMode, surah, page, pageSize } = query;
              if (queryMode === 'surah') {
                  return this.reflectionService.get_surah(surah, page, pageSize).pipe(
                    switchMap((response: any) => {
                                  // Map each ayah to include arabic_text
                      const ayahsWithArabicText = response.data.map((ayah: any) => ({
                        ...ayah,
                        arabic_text: ayah.quran_text.text,
                        ayah_id: ayah.quran_text.aya,
                        surah_id: surah
                      }));
                      return this.loadReflectionsForAyahs(ayahsWithArabicText)
                      .pipe(
                              map((reflectionResponses: ReflectionResponse[]) => {
                                const ayahsWithReflections = this.mapReflectionstoAyahs(ayahsWithArabicText, reflectionResponses);                      
                                return loadUpdatedAyahsSuccess({
                                  ayahs: ayahsWithReflections,
                                  queryMode: queryMode,
                                  surah: surah,
                                  page: response.page,
                                  pageSize: pageSize,
                                  totalRes: response.total,
                                }) // remove.items for the previous one
                              })
                      )
                    }),
                  )
              } else if (queryMode === 'reflectionSearch') {
                return this.reflectionService.get_reflections(filterText, page, pageSize).pipe(
                  map((response: any) =>
                      loadUpdatedAyahsSuccess({
                        ayahs: response.items.map((item: any) => item._source),
                        queryMode: queryMode,
                        page: response.page,
                        pageSize: pageSize,
                        totalRes: response.total
                      }) // remove.items for the previous one
                  ),
                )
              } else if (queryMode === 'ayahSearch') {
                return this.reflectionService.search_ayahs(filterText, page, pageSize).pipe(
                  switchMap((response: any) => {
                                // Map each ayah to include arabic_text
                    const adjustedAyahs = response.results.map((item: any) => ({
                      ...item,
                      arabic_text: item.text_ar,
                      ayah_id: item.ayah,
                      surah_id: item.surah
                    }));
                    return this.loadReflectionsForAyahs(adjustedAyahs)
                    .pipe(
                      map((reflectionResponses: ReflectionResponse[]) => {
                        const ayahsWithReflections = this.mapReflectionstoAyahs(adjustedAyahs, reflectionResponses);   
                        return loadUpdatedAyahsSuccess({
                            ayahs: ayahsWithReflections,
                            queryMode: queryMode,
                            surah: surah,
                            page: response.page,
                            pageSize: pageSize,
                            totalRes: response.total,
                          }) // remove.items for the previous one
                      })
                    )
                    }
                  ),
                )
            } else { // default homepage updated ayahs
                return this.reflectionService.get_updated_ayahs(page, pageSize).pipe(
                  map((response: any) =>
                      loadUpdatedAyahsSuccess({
                        ayahs: response.items.map((item: any) => item._source),
                        queryMode: queryMode,
                        page: response.page,
                        pageSize: pageSize,
                        totalRes: response.total
                      }) // remove.items for the previous one
                  ),
                )
              }
            })
        )
    )


    loadAyahDetails$ = createEffect(() =>
        this.actions$.pipe(
          ofType(loadUpdatedAyahsSuccess),
          mergeMap(({ ayahs, queryMode }) =>
            from(ayahs).pipe(
              mergeMap((ayah) => {

                // Prepare the observables for this ayah
                const observables: Record<string, Observable<any>> = {
                  // Always fetch English transliteration
                  english_translation: this.reflectionService.get_ayah_eng_translation(
                    ayah.surah_id,
                    ayah.ayah_id
                  ),
                  english_transliteration: this.reflectionService.get_ayah_eng_transliteration(
                    ayah.surah_id,
                    ayah.ayah_id
                  )
                };

                // Only fetch Arabic text if not 'surah' mode AND if not already present
                if (queryMode !== 'surah' && !ayah.arabic_text) {
                  observables["arabic_text"] = this.reflectionService.get_ayah_quran_text(
                    ayah.surah_id,
                    ayah.ayah_id
                  );
                }

          // forkJoin once per ayah
          return forkJoin(observables).pipe(
            map(details => loadAyahDetailsSuccess({
              ayah: {
                ...ayah,
                // Preserve existing arabic_text if it exists
                arabic_text: ayah.arabic_text || details["arabic_text"] || null,
                english_translation: details["english_translation"],
                english_transliteration: details["english_transliteration"],
              }
            }))
          );
        })
      )
    )
  )
);

loadSingleReflection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadSingleReflection),

    switchMap(({ reflectionId }) =>
      this.reflectionService
        .get_reflection(reflectionId)
        .pipe(
          map((reflection: any) => {
            const ayah = {
              surah_id: reflection.surah_id,
              ayah_id: reflection.ayah_id,
              arabic_text: "",
              english_transliteration: "",
              english_translation: "",
              reflection_count: 1,
              reflections: [
                reflection
              ]
            };
            return loadUpdatedAyahsSuccess({
              ayahs: [ayah],
              queryMode: 'singleReflection',
              page: 1,
              pageSize: 1,
              totalRes: 1
            });
          })
        )
    )
  )
);

createReflection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(createReflection),
    switchMap(action =>
      this.reflectionService.create_reflection(action.reflection).pipe(
        map(reflection => {
          if (reflection.status === 'pending') {
            return createReflectionPending({
              ayah_id: reflection.ayah_id,
              surah_id: reflection.surah_id,
              reflection
            });
          }
          return createReflectionSuccess({
            ayah_id: reflection.ayah_id,
            surah_id: reflection.surah_id,
            reflection: {
              ...reflection,
              // liked_by_me: false
            } 
          });
        }
        ),
        catchError(error =>
          of(createReflectionFailure({ error }))
        )
      )
    )
  )
);

deleteReflection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(deleteReflection),
    switchMap(action =>
      this.reflectionService.delete_reflection(action.id).pipe(
        map(() => deleteReflectionSuccess({ 
          ayah_id: action.ayah_id,
          surah_id: action.surah_id,
          id: action.id
        })),
        catchError(error =>
          of(deleteReflectionFailure({ error }))
        )
      )
    )
  )
);

likeReflection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(likeReflection),
    // tap(action =>
    //   console.log('like reflection action FIRED', action)
    // ),
    switchMap(action =>
      this.reflectionService.like_reflection(action.id).pipe(
        // tap(response =>
        //   console.log('API response', response)
        // ),
        map(response => likeReflectionSuccess({
          ayah_id: action.ayah_id,
          surah_id: action.surah_id,
          id: response.reflection_id,
          likedByMe: response.liked_by_me,
          likeCount: response.like_count
        })),
        catchError(error =>
          of(likeReflectionFailure({ error }))
        )
      )
    )
  )
);


unlikeReflection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(unlikeReflection),
    switchMap(action =>
      this.reflectionService.unlike_reflection(action.id).pipe(
        map(response => unlikeReflectionSuccess({
          ayah_id: action.ayah_id,
          surah_id: action.surah_id,
          id: response.reflection_id,
          likedByMe: response.liked_by_me,
          likeCount: response.like_count
        })),
        catchError(error =>
          of(unlikeReflectionFailure({ error }))
        )
      )
    )
  )
);

reportReflection$ = createEffect(() =>
  this.actions$.pipe(
    ofType(reportReflection),
    // tap(action =>
    //   console.log('report reflection action FIRED', action)
    // ),
    switchMap(action =>
      this.reflectionService.report_reflection(action.id, action.reason, action.note).pipe(
        // tap(response =>
        //   console.log('API response', response)
        // ),
        map(response => reportReflectionSuccess({
          ayah_id: action.ayah_id,
          surah_id: action.surah_id,
          id: response.reflection_id
        })),
        catchError(error =>
          of(reportReflectionFailure({ error }))
        )
      )
    )
  )
);

showSuccess$ = createEffect(() =>
  this.actions$.pipe(
    ofType(reportReflectionSuccess, createReflectionSuccess, createReflectionPending),
      tap(async action => {
          const toast = await this.toastController.create({ 
              message: this.toastMessages[action.type],
              duration: 3000,
              position: 'bottom',
              icon: 'checkmark-circle-outline',
              color: 'success'
          });
          await toast.present();
      })
  ),
  { dispatch: false }
);

showPending$ = createEffect(() =>
  this.actions$.pipe(
    ofType(createReflectionPending),
      tap(async action => {
          const toast = await this.toastController.create({ 
              message: this.toastMessages[action.type],
              duration: 3000,
              position: 'bottom',
              icon: 'time-outline',
              color: 'tertiary'
          });
          await toast.present();
      })
  ),
  { dispatch: false }
);

showError$ = createEffect(() =>
    this.actions$.pipe(
        ofType(reportReflectionFailure),
        tap(async action => {
            const toast = await this.toastController.create({ 
                message: this.errorByStatus[action.error?.status] ?? 'Something went wrong. Please try again.',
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