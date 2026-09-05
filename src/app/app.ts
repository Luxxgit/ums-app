import { Component, signal } from '@angular/core';
//se volessi TUTTO STANDALONE
// 1. devo importare anche IL COMPONENTE FIGLIO IN CIMA AL FILE 
import { UsersComponent } from './users/users.component';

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
}
// 4. A QUESTO PUNTO SE SCRIVO <app-users></app-users> in app.html lo posso vedree a schermo!