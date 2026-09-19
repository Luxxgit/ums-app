import { Component, signal, inject } from '@angular/core';
import { User, UserService } from './users/user-service';
//se volessi TUTTO STANDALONE
// 1. devo importare anche IL COMPONENTE FIGLIO IN CIMA AL FILE 

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  //standalone: false, 2. QUI CAMBIO IN TRUE
  standalone: false,
  //imports: [UsersComponent], // 3. LO AGGIUNGI QUI NEGLI IMPORTS
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ums');
  
  userService = inject (UserService)
  //////// FACCIAMO COSI MA POSSIAMO ANCHE INIETTARE NEL COSTRUTTORE, COME GIà FATTO IN users-list.component.ts 
  // UNA VOLTA TOLTO DA users-list.component.ts IL RUOLO DI MOSTRARE UTENTI CHE INVECE RICEVE E BASTA, VEDI CHE HO CANCELLATO li riga con getUsers():
  // poi aggiungo in app.html [users] = 'users'
  users = this.userService.getUser();
  

  onDeleteUser(user: User):void {
    this.userService.deleteUser(user) ;//per avere userService qui lo devo iniettare qui sopra CON INJECT PER INIETTARE UN SERVIZIO
    this.users = this.userService.getUser();
  }
  showUserForm(user:User):void{}
}
// 4. A QUESTO PUNTO SE SCRIVO <app-users></app-users> in app.html lo posso vedree a schermo!