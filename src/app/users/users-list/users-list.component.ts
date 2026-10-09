import { Component , EventEmitter, OnInit, Output, Input, inject} from '@angular/core';
import { User, UserService } from '../user-service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({ 
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
export class UsersListComponent /*implements OnInit*/ {
  // per correggere "Type Observable is missing the following properties etc etc" sotto dove  this.users = this.userService.getUsers();
  // devo correggere // users: User[] = []; DEVO DIRE CHE è UN OBSERVABLE !!! VEDI IN SERVICE !!! 
  // TOLGO QUESTO LASCIO SOLO GIU // users$!: Observable<User[]>;  // ok e piu pulito di users$= new Observable <User[]>()
  // oppure sotto direttamente accedendo a users$ = this.userService.getUsers() --> così sa già che è un observable perchè getUser()
  //users: User[] = []; //rimetto perchè uso in subscribe!! /////// FACCIO CON PIPE ASYNC PER CONSUMARE OBSERVABLE IN TEMPLATE USERS-LIST.HTML
  router= inject (Router);
  userService = inject(UserService); 
  /////////////////////// metto solo questo di seguito che è più che sufficiente: /////////////
  users$ = this.userService.getUsers(); //////// FACCIO CON PIPE ASYNC PER CONSUMARE OBSERVABLE IN TEMPLATE USERS-LIST.HTML
    /*ngOnInit () {
      //this.users$ = this.userService.getUsers();
      this.users$.subscribe(users => {
      console.log (users); //ok vedo risposta file json con elenco utenti
      this.users = users
    });
  }*/
  updateUser(user: User): void {
    this.router.navigate(['users', user.id])
  }
 //QUANDO L'UTENTE CLICCA IL BOTTONE NEL COMPONENTE DELLA LISTA:   
  deleteUser(user: User):void {
    this.userService.userDeleted.next(user);
    this.users$ = this.userService.getUsers(); 
  }
}