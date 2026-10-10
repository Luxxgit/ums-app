import { Component, signal, inject, OnDestroy } from '@angular/core';
import { User, UserService } from './users/user-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnDestroy{
  //protected readonly title = signal('ums');
  protected readonly title = signal('User Management System'); //metto come title in app.html al posto di nome statico
  protected userCols = signal(12);
  protected formCols = signal(0);
  selectedUser: User | null = null;
  ///////////// da cancellare poi, faccio fare a app.html con iniezione di ROUTER-OUTLET/////////////////////////
  userService = inject (UserService) //o inietto in costruttore Dependency Injection
  users = this.userService.getUsers();
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
  
  // per il destroy aggiungo questo: // MEGLIO: INIZIALIZZO QUI FUORI E POI USO NEL COSTRUTTORE, SE NO NON POSSO USARLA NEL ngOnDestroy
  userUpdatedSub: Subscription;//dichiarato IL TIPO Subscription e la variabile stessa fuori dal costruttore cosi rimane ANCHE DOPO attivazione e fine del COSTRUTTORE!!
  userDeletedSub: Subscription;
  userCreatedSub: Subscription;
  // CON AGGIUNTA SUBJECT IN SERVICE, AGGIUNGO UN COSTRUTTORE 
  constructor() {
      this.userUpdatedSub = this.userService.userUpdated.subscribe(user => { // con destroy aggiungo this.userUpdatedSub =... cosi ritorno subito tale Subscription
      //this.userService.userUpdated.subscribe(user => {
      this.onUpdateUser(user);
      console.log('user updated');
      });
      this.userDeletedSub = this.userService.userDeleted.subscribe( user => {
        this.onDeleteUser(user);
        console.log('user deleted');
      });
      this.userCreatedSub = this.userService.userCreated.subscribe( user => {
        this.onCreateUser(user);
        console.log('user deleted');
      });
  }
  ngOnDestroy(): void {
    this.userUpdatedSub.unsubscribe();
    this.userDeletedSub.unsubscribe();
    //console.log('app distroyed'); // lo vedo solo nella console del termina/app
  }
  onDeleteUser(user:User):void {
    this.userService.deleteUser(user) ; //ESEGUE LA FUNZIONE IN USERSERVICE CHE FILTRA L'ARRAY DI USERS RITORNANDO TUTTI TRANNE QUELLO CON ID CLICCATO, DA ELIMINARE.
    //this.users = this.userService.getUsers();
  }
  onCreateUser(user: User): void {
     this.userService.createUser(user);
  }
  /*showUserForm(user:User):void{
    //alert('evento showUserForm funziona!');
    this.selectedUser = {...user};// Object.assign({}, user)
    this.userCols.set(8);
    this.formCols.set(4);
  }*/
  onUpdateUser(user:User) {
    this.userService.updateUser(user);
    /*this.users = [...this.userService.getUsers()];
    this.selectedUser = null;
    this.userCols.set(12);
    this.formCols.set(0);*/

  }
}
