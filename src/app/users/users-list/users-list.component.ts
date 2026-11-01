import { Component , EventEmitter, OnInit, Output, Input, inject} from '@angular/core';
import { User, UserService } from '../user-service';
import { Router } from '@angular/router';
import { Observable, of, Subscribable, Subscription } from 'rxjs';

@Component({ 
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
export class UsersListComponent /*implements OnInit*/ {
  //router= inject (Router); //userService = inject(UserService);// non uso inject ma injection nel constructor, cosi uso quello anche per inizializzare altre cose.
  users$: Observable<User[]> = of([]);
  loadUsers: Subscription;

  constructor(private userService:UserService, private router: Router) {
    //this.users$ = this.userService.getUsers(); non mi serve più qui diretta, faccio fare al behaviorsubject!!!!!!
    this.loadUsers= this.userService.usersSubject.subscribe(res => {
      if(res) {
        this.users$ = this.userService.getUsers();
      }
    })
    
  }
  //metto solo questo di seguito che è più che sufficiente:  users$ = this.userService.getUsers();//Ma poi faccio metodo alternativo del corso cosi allineato
  //////// FACCIO CON PIPE ASYNC PER CONSUMARE OBSERVABLE IN TEMPLATE USERS-LIST.HTML
  /*Dato che inizializzare un Observable nel costruttore non fa operazioni pesanti o blocchi, farlo lì è assolutamente sicuro e pulito
  //ed evita che se lo metti nll'ngOnInit typescript ti dica che la variabile non è stata inizializzata e tocca mettere il punto esclamativo per
  ngOnInit () {
      this.users$ = this.userService.getUsers()
  };*/
  /*updateUser(user: User): void {
    this.router.navigate(['users', user.id])
  }*/
 //QUANDO L'UTENTE CLICCA IL BOTTONE TRASH NEL COMPONENTE DELLA LISTA:   
  deleteUser(user: User):void {
    this.userService.userDeleted.next(user);
    //this.users$ = this.userService.getUsers();//NON mi serve più col Behaviorsubject: ci pensa lui a ricaricare lista se il service dice che è true il delete
    //vedi qui su poi if(res) -- res sarebbe il true che riceve dalla funzione in service che fa chiamata con DELETE al db deleteUser(user: User): Observable<void> {
  }
}