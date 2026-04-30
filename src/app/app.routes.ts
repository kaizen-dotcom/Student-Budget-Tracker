import { Routes } from '@angular/router';

export const routes: Routes = [
  
  {
    path: '',
    redirectTo: 'splashscreen', //  unang page ng app
    pathMatch: 'full',
  },
   
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'addexpense',
    loadComponent: () => import('./addexpense/addexpense.page').then(m => m.AddexpensePage),
  },
  {
    path: 'add-budget',
    loadComponent: () => import('./add-budget/add-budget.page').then(m => m.AddBudgetPage),
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.page').then(m => m.SettingsPage),
  },

  {
    path: 'splashscreen',
    loadComponent: () => import('./splashscreen/splashscreen.page').then(m => m.SplashscreenPage)
  },

  {
    path: 'sign-in',
    loadComponent: () => import('./sign-in/sign-in.page').then(m => m.SignInPage)
  },

  {
    path: 'sign-up',
    loadComponent: () => import('./sign-up/sign-up.page').then(m => m.SignUpPage)
  },

  {
    path: 'forgotpassword',
    loadComponent: () => import('./forgotpassword/forgotpassword.page').then(m => m.ForgotpasswordPage)
  },

  {
    path: 'validation',
    loadComponent: () => import('./validation/validation.page').then(m => m.ValidationPage)
  },

  {
    path: 'newpassword',
    loadComponent: () => import('./newpassword/newpassword.page').then(m => m.NewpasswordPage)
  },
  
  {
    path: 'history',
    loadComponent: () => import('./history/history.page').then(m => m.HistoryPage)
  },
  
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.page').then(m => m.ProfilePage)
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about.page').then( m => m.AboutPage)
  },
  {
    path: 'notification',
    loadComponent: () => import('./notification/notification.page').then( m => m.NotificationPage)
  },
  

];