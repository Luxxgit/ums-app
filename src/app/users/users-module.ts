import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing-module';
import { UsersList } from './users-list/users-list';

@NgModule({
  declarations: [UsersList],
  imports: [CommonModule, UsersRoutingModule], //SE è STANDALONE LO METTO QUI, SE NO IN DECLARATIONS!!!!!!!1

  exports: [UsersList], //// NOTA: DEVO ANCHE ESPORTARE il componente SE VOGLIO CHE SIA VISIBILE IN APP.HTML
})
export class UsersModule {}
