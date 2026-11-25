import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './users/users-list/users-list.component';
import { UserFormComponent } from './users/user-form/user-form.component';
import { UserDetailsComponent } from './users/user-details/user-details.component';
import { activateUsersFnGuard } from './users/activate-users-fn-guard';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';

const routes: Routes = [{
  path: 'users',
  component: UsersListComponent,
  canActivate: [activateUsersFnGuard]
},
{
  path: 'users/create',
  component: UserFormComponent,
  pathMatch: 'full',
  canActivate: [activateUsersFnGuard]
},
{
  path: 'users/:id',
  component: UserFormComponent,
  canActivate: [activateUsersFnGuard]
},
{
  path: 'users/:id/show',
  component: UserDetailsComponent,
  canActivate: [activateUsersFnGuard]
},
{
  path: 'login',
  component: LoginComponent
},
{
  path: 'signup',
  component: SignupComponent
},
{
  path: '',
  redirectTo: 'users',
  pathMatch: 'full'
},
{
  path: '**', // Cattura qualsiasi percorso non riconosciuto
  redirectTo: 'users' // Oppure carica un PageNotFoundComponent
}
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
