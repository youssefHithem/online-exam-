import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { SigninComponent } from './core/auth/signin/signin.component';

import { ForgetpasswordComponent } from './core/auth/forgetpassword/forgetpassword.component';
import { VerifycodeComponent } from './core/auth/verifycode/verifycode.component';
import { SetpasswordComponent } from './core/auth/setpassword/setpassword.component';
import { RegisterComponent } from './core/auth/register/register.component';

export const routes: Routes = [

  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'signin', pathMatch: 'full' },
      { path: 'signin', component: SigninComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'forgetpassword', component: ForgetpasswordComponent },
      { path: 'verifycode', component: VerifycodeComponent },
      { path: 'setpassword', component: SetpasswordComponent }
    ]
  }, 
  { path: '**', redirectTo: '' }
];
