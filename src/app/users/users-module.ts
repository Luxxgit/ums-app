import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing-module';
import { UsersListComponent } from './users-list/users-list.component';

import { UserComponent } from './user/user.component'; //fatto in automatico dall'editor quando creato componente

@NgModule({
  declarations: [UsersListComponent, UserComponent], // UserComponent in declarations perchè NON è impostato in standalone nel Component ma come tradizionale
  imports: [CommonModule, UsersRoutingModule], //SE è STANDALONE LO METTO QUI, SE NO IN DECLARATIONS!!!!!!!1

  exports: [UsersListComponent], //// NOTA: DEVO ANCHE ESPORTARE il componente SE VOGLIO CHE SIA VISIBILE IN APP.HTML
  //non mi serve esportare UserComponent perchè deve essere visibile solo nel modulo users
})
export class UsersModule {}
