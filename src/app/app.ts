import { Component, signal, inject } from '@angular/core';
import { User, UserService } from './users/user-service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('ums');
  protected readonly title = signal('User Management System'); //metto come title in app.html al posto di nome statico
  protected userCols = signal(12);
  protected formCols = signal(0);
  selectedUser: User | null = null;
  ///////////// da cancellare poi, faccio fare a app.html con iniezione di ROUTER-OUTLET/////////////////////////
  userService = inject (UserService) //o inietto in costruttore Dependency Injection
  users = this.userService.getUsers();
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////

  // CON AGGIUNTA SUBJECT IN SERVICE, AGGIUNGO UN COSTRUTTORE 
  constructor() {
    this.userService.userUpdated.subscribe(user => {
      this.onUpdateUser(user);
    }
    );
  }
  onDeleteUser(user:User):void {
    this.userService.deleteUser(user) ;
    this.users = this.userService.getUsers();
  }
  showUserForm(user:User):void{
    //alert('evento showUserForm funziona!');
    this.selectedUser = {...user};// Object.assign({}, user)
    this.userCols.set(8);
    this.formCols.set(4);
  }
  onUpdateUser(user:User) {
    this.userService.updateUser(user);
    this.users = [...this.userService.getUsers()];
    this.selectedUser = null;
    this.userCols.set(12);
    this.formCols.set(0);

  }
}
