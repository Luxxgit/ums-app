import { Component , EventEmitter, OnInit, Output, Input, inject} from '@angular/core';
import { User, UserService } from '../user-service';
import { Router } from '@angular/router';

@Component({ 
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
export class UsersListComponent implements OnInit {
  //@Input () users: User[] = [];
  //!!!!!!!!!!!! NOTA: non gestiamo più con Input!  (UsersList aveva bisogno di un elenco di users)
  //  perchè tolta logica in app.html passando variabile, messo <ROUTER-OUTLET> !!!!
  // IL COMPONENTE VIENE CARICATO DALL'OUTLET!
  
  
  //@Output () userDeleted = new EventEmitter<User>(); elimino quando uso subject e subscription

  users: User[] = []; 
  // TOLGO QUANDO GESTISCO CON ROTTE: @Output () userToBeUpdated = new EventEmitter<User>();
  // INIETTO IL NAVIGATORE
  router= inject (Router);
  // INIETTO IL SERVIZIO
  userService = inject(UserService); 
  // carichiamo i dati dopo Router-Outlet aggiunto --> 
  // quando la vista è pronta dobbiamo popolare l'arry users
  ngOnInit () {
    //console.log('view inizialized -- NGONIT()')
    this.users = this.userService.getUsers();
  }
  updateUser(user: User): void {
    // UNA VOLTA CHE METTIAMO LE ROTTE, NON C'è PIU BISONGNO DI EMETTERE L'EVENTO CHE VADA AL PADRE (app.html --> <app-users-list)
    // NOT ANYMORE: this.userToBeUpdated.emit(user);
    this.router.navigate(['users', user.id])
  }

 //QUANDO L'UTENTE CLICCA IL BOTTONE NEL COMPONENTE DELLA LISTA:   
  deleteUser(user: User):void {
    // this.userDeleted.emit(user); // ok cosi emettiamo l'evento e l'ascoltatore sarebbe il componente padre ovvero app, quindi vado in app.html/// Tolgo quando subject
    
    // 1. Invii il segnale "radio" dicendo qual è l'utente da eliminare --> VA IN APP!! DOVE C'è ABBONAMENTO A QUEL CANALE RADIO
    this.userService.userDeleted.next(user);
    this.users = this.userService.getUsers(); // 2. Chiedi subito l'array aggiornato al servizio per ridisegnare la tabella // aggiorna la vista locale con il nuovo array
  }

}
