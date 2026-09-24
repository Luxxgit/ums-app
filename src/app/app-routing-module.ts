import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './users/users-list/users-list.component';
import { UserFormComponent } from './users/user-form/user-form.component';

const routes: Routes = [{
  path: 'users',
  component: UsersListComponent
},
{
  path: 'users/crate',
  component: UserFormComponent,
  pathMatch: 'full'
},
{
  path: 'users/:id',
  component: UserFormComponent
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
