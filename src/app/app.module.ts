import { model, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy, RouterModule } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { provideHttpClient, HTTP_INTERCEPTORS, withInterceptors } from '@angular/common/http'
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { reflectionReducer } from './core/store/reflection/reflection.reducer';
import { userReducer } from './core/store/user/user.reducer';
import { provideState, provideStore, StoreModule } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideEffects } from '@ngrx/effects';
import { ReflectionEffects } from './core/store/reflection/reflection.effects';
import { SurahEffects } from './core/store/surah/surah.effect';
import { AyahEffects } from './core/store/ayah/ayah.effects';
import { provideAnimations } from '@angular/platform-browser/animations';
import { surahReducer } from './core/store/surah/surah.reducer';
import { ayahReducer } from './core/store/ayah/ayah.reducer';
import { aiChatReducer } from './core/store/ai-chat/ai-chat.reducer';
import { AuthInterceptor } from './services/auth.service';
import { UserEffects } from './core/store/user/user.effects';
import { moderationReducer } from './core/store/moderation/moderation.reducer';
import { ModerationEffects } from './core/store/moderation/moderation.effects';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule,
    BrowserAnimationsModule,
    IonicModule.forRoot(), AppRoutingModule, RouterModule],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideHttpClient(withInterceptors([AuthInterceptor])),
    // provideHttpClient(),
    provideStore({
      reflections: reflectionReducer, 
      allSurahs: surahReducer, 
      ayahs: ayahReducer, 
      aiChat: aiChatReducer, 
      user: userReducer,
      moderation: moderationReducer,
    }),
    provideEffects([ReflectionEffects, SurahEffects, AyahEffects, UserEffects, ModerationEffects]),
    provideStoreDevtools({maxAge: 25, logOnly: false}),
    provideAnimations(),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
