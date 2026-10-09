import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing-module';
import { UsersListComponent } from './users-list/users-list.component';

import { UserComponent } from './user/user.component';
import { UserFormComponent } from './user-form/user-form.component';
import { FormsModule } from '@angular/forms';
import { UserDetailsComponent } from './user-details/user-details.component';

@NgModule({
  declarations: [
    UsersListComponent,
    UserComponent,
    UserFormComponent,
    UserDetailsComponent
  ], //// <-- TUTTI i componenti del modulo (appartengono a questo modulo)

  imports: [
    CommonModule, 
    UsersRoutingModule, 
    FormsModule,
    // UserDetailsComponent <-- importo qui se metto nel componente standalone:true, se false devo mettere in declarations!!
  ], //// <-- SOLO ALTRI MODULI (mai componenti tradizionali)

  exports: [
    UsersListComponent,
    UserFormComponent
  ], //// <-- SOLO i componenti che vuoi usare FUORI da questo modulo (es. in AppComponent)

})
export class UsersModule {}
