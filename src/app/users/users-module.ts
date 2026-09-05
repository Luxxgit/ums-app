import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersComponent } from './users.component';

import { UsersRoutingModule } from './users-routing-module';
import { UsersList } from './users-list/users-list';

@NgModule({
  declarations: [UsersList],
  imports: [CommonModule, UsersRoutingModule, UsersComponent], //SE è STANDALONE LO METTO QUI, SE NO IN DECLARATIONS!!!!!!!1

  exports: [UsersComponent], //// NOTA: DEVO ANCHE ESPORTARE IL MODULO SE VOGLIO CHE SIA VISIBILE IN APP.HTML
})
export class UsersModule {}
