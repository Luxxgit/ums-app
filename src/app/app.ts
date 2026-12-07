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
  protected readonly title = signal('User Management System');
  
  userService = inject (UserService)

  // per il destroy aggiungo questo: // MEGLIO: INIZIALIZZO QUI FUORI E POI USO NEL COSTRUTTORE, SE NO NON POSSO USARLA NEL ngOnDestroy
  userUpdatedSub: Subscription;//dichiarato IL TIPO Subscription e la variabile stessa fuori dal costruttore cosi rimane ANCHE DOPO attivazione e fine del COSTRUTTORE!!
  userDeletedSub: Subscription;
  userCreatedSub: Subscription;
 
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
        console.log('user created');
      });
  }
  ngOnDestroy(): void {
    this.userUpdatedSub.unsubscribe();
    this.userDeletedSub.unsubscribe();
    this.userCreatedSub.unsubscribe();
    //console.log('app distroyed'); // lo vedo solo nella console del termina/app
  }

  onDeleteUser(user:User):void {
    this.userService.deleteUserHttp(user).subscribe(console.log)
  }

  onCreateUser(user: User): void {
     this.userService.createUser(user).subscribe(console.log)
  }

  onUpdateUser(user:User) {
    this.userService.updateUser(user).subscribe(console.log)
  }
}
