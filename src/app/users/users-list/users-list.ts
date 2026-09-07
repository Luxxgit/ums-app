import { Component } from '@angular/core';
import { User , UserService } from './user'; // importiamo anche UserService
////// NOTA BENE !!!! in Typescrip un decoratore come @Component DEVE TROVARSI SUBITO PRIMA DELLA CLASSE CHE STA CONFIGURANDO!!!!!!!!!!!!
@Component({ 
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.css',
  templateUrl: './users-list.html',
})
//User[] --> array di oggetti User
export class UsersList {
  // array di dati nome, cognome, telefono, provincia etc  e interface User {} trasferiti in users.ts (users-service.ts)
  // MA DEVO RIMETTERE LA PPROPRIETA' Users perche se no da errore in template suers-list.html + costruttore
  users: User []  = [];
  constructor (private userService: UserService) {
    //qui sotto funziona, ma se volessimo cambiare il servizio qui sotto, dovremmo modificare anche questo componente 
    // e tutti quelli dove abbiamo creato una istanzad di UserService:
    /*const service = new UserService();
    this.users = service.getUser();*/
      this.users = userService.getUser();
  }

  // SE HO VECCHIO *ngFor, devo passare una FUNZIONE al Trackby: 
  /*trackUser (index:number, user: User):string {
    return user.email;
    ///// => iniettiamo quindi il servizio nel costruttore ()
  }*/
}
