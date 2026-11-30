import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { UserGuard } from './guards/user.guard';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'user-profile',
    loadChildren: () => import('./user-profile/user-profile.module').then( m => m.UserProfilePageModule),
    canActivate: [UserGuard]
  },
  {
    path: 'reflection/:id',
    loadChildren: () => import('./reflection/reflection.module').then( m => m.ReflectionPageModule)
  },
  {
    path: 'moderation',
    loadChildren: () => import('./moderation/moderation.module').then( m => m.ModerationPageModule)
  },
  // {
  //   path: 'ask',
  //   loadChildren: () => import('./ai-chat/ai-chat.module').then( m => m.AiChatPageModule)
  // },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
