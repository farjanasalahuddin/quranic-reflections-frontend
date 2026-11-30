import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { ReflectionsService } from "src/app/services/reflections.service";
import { catchError, exhaustMap, switchMap, mergeMap, map, from, filter, forkJoin, of, withLatestFrom } from "rxjs";
import { loadReflections, loadReflectionsSuccess } from "./reflection.actions";
import { loadUpdatedAyahsSuccess } from "../ayah/ayah.actions";
import { selectFilterText } from "../ayah/ayah.selector";
import { AyahState } from "../ayah/ayah.reducer";


@Injectable()
export class ReflectionEffects {
    private actions$ =  inject(Actions);
    private reflectionService =  inject(ReflectionsService);
    private store = inject(Store<{ ayah: AyahState }>);

    loadReflections$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadReflections),
            mergeMap(({filterText, page, size}) =>
                this.reflectionService.get_reflections(filterText, page, size).pipe(
                    map((response: any) =>
                        loadReflectionsSuccess({
                            reflections: response

                            // reflections: response.items.map((item: any) => item._source)
                        }) // remove.items for the previous one
                    ),
                    // catchError(error => 
                    //     of()
                    // )
                )
            )
        )
    )

    // likeReflection$ = createEffect(() =>
    //     this.actions$.pipe(
    //       ofType(likeReflection),
    //       switchMap(action =>
    //         this.reflectionService.like_reflection(action.id).pipe(
    //           map(response => likeReflectionSuccess({ 
    //             id: response.reflection_id,
    //             likedByMe: response.liked_by_me,
    //             likeCount: response.like_count
    //           })),
    //           catchError(error =>
    //             of(likeReflectionFailure({ error }))
    //           )
    //         )
    //       )
    //     )
    // );
    

    // loadReflectionsAfterAyahs$ = createEffect(() =>
    //     this.actions$.pipe(
    //       ofType(loadUpdatedAyahsSuccess),
    //       withLatestFrom(this.store.select(selectFilterText)),
    //       switchMap(([action, filterText]) => {
      
    //         const requests = action.ayahs.map(ayah =>
    //           this.reflectionService.get_reflections_by_surah_ayah(ayah.surah_id, ayah.ayah_id, filterText)
    //         );
      
    //         return forkJoin(requests).pipe(
    //           map(results => {
    //             const reflections = results.reduce((acc, val) => acc.concat(val),[]);
    //             return loadReflectionsSuccess({ reflections });
    //           })
    //         );
      
    //       })
    //     )
    //   );

      // createReflection$ = createEffect(() =>
      //   this.actions$.pipe(
      //     ofType(createReflection),
      //     switchMap(action =>
      //       this.reflectionService.create_reflection(action.reflection).pipe(
      //         map(reflection => 
      //           createReflectionSuccess({ reflection })
      //         ),
      //         catchError(error =>
      //           of(createReflectionFailure({ error }))
      //         )
      //       )
      //     )
      //   )
      // );

      // deleteReflection$ = createEffect(() =>
      //   this.actions$.pipe(
      //     ofType(deleteReflection),
      //     mergeMap(({ id }) =>
      //       this.reflectionService.delete_reflection(id).pipe(
      //         map(() => deleteReflectionSuccess({ id })),
      //         catchError(error =>
      //           of(deleteReflectionFailure({ error }))
      //         )
      //       )
      //     )
      //   )
      // );


}