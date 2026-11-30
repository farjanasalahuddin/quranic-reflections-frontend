import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { ReflectionsService } from "src/app/services/reflections.service";
import { catchError, exhaustMap, switchMap, mergeMap, map } from "rxjs";
import { loadSurahs, loadSurahsSuccess, loadSingleSurah, loadSingleSurahSuccess, loadAyah, loadAyahSuccess } from "./surah.actions";
import { loadAyahDetailsSuccess } from "../ayah/ayah.actions";


@Injectable()
export class SurahEffects {
    private actions$ =  inject(Actions);
    private reflectionService =  inject(ReflectionsService);

    loadSurahs$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadSurahs),
            mergeMap(() =>
                this.reflectionService.get_all_surahs().pipe(
                    map((allSurahs: any) =>
                        loadSurahsSuccess({allSurahs})
                    ),
                    // catchError(error => 
                    //     of()
                    // )
                )
            )
        )
    )

    loadSingleSurah$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadSingleSurah),
            mergeMap(action =>
                this.reflectionService.get_surah(action.surahId, 1, 10).pipe(
                    map((surah: any) =>
                        loadSingleSurahSuccess({surah})
                    )
                )
            )
        )
    )

    loadSingleAyah$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadAyah),
            mergeMap(action =>
                this.reflectionService.get_ayah_quran_text(action.surahId, action.ayahId).pipe(
                    map((ayah: any) =>
                        loadAyahSuccess({ayah})
                    )
                )
            )
        )
    )

}