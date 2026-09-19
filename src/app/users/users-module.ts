import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing-module';
import { UsersListComponent } from './users-list/users-list.component';

import { UserComponent } from './user/user.component';
import { UserFormComponent } from './user-form/user-form.component'; 

@NgModule({
  declarations: [UsersListComponent, UserComponent, UserFormComponent], 
  imports: [CommonModule, UsersRoutingModule], 
  exports: [UsersListComponent, UserFormComponent], 
})
export class UsersModule {}
