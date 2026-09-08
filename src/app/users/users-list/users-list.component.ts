import { Component , OnInit} from '@angular/core';
import { User , UserService } from '../user-service'; // importiamo anche UserService
////// NOTA BENE !!!! in Typescrip un decoratore come @Component DEVE TROVARSI SUBITO PRIMA DELLA CLASSE CHE STA CONFIGURANDO!!!!!!!!!!!!
@Component({ 
  //se non ho una injection con providedIn: 'root' in user-service.ts, devo mettere qui il provider, che sarà solo per questo componente.
  // providers: [UserService], // cosi crea l'@Injectable qui
  // NOTA: posso avere anche uno UserService globale e poi qui dire di usarne uno più specifico
  // providers: [{provide:UserService, userClass: Myclass}],
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
//User[] --> array di oggetti User
//BEST PRACTICE: USARE IMPLEMENTS ONINIT() e poi usare IL METODO NGONINIT() NELLA CLASSE PER FARE FARE LE OPERAZIONI VARIE. 
//IL CONSTRUCTOR serve solo per RICEVERE LE DIPENDENZE (INJECTION DEL SERVIZIO)
export class UsersListComponent implements OnInit {
  // array di dati nome, cognome, telefono, provincia etc  e interface User {} trasferiti in users.ts (users-service.ts)
  // MA DEVO RIMETTERE LA PPROPRIETA' Users perche se no da errore in template suers-list.html + costruttore
  users: User []  = [];
  private userService: UserService;
  /* stai dicendo a TypeScript semplicemente:
   "La variabile userService deve contenere un oggetto istanziato dalla classe UserService."
   Questo definisce solo il tipo e dice a TypeScript quali proprietà e metodi ci si aspetta che quell'oggetto abbia.
   */
  constructor (userService: UserService) {
    this.userService = userService;
    //qui sotto funziona, ma se volessimo cambiare il servizio qui sotto, dovremmo modificare anche questo componente 
    // e tutti quelli dove abbiamo creato una istanzad di UserService:
    /*const service = new UserService();
    this.users = service.getUser();*/

    //this.users = this.userService.getUser(); LO SPOSTO IN NGONINIT()
    console.log('called the constructor - creata instanza');
  }
  ngOnInit () {
    console.log('view inizialized -- NGONIT()')
    this.users = this.userService.getUser();
  }
  // SE HO VECCHIO *ngFor, devo passare una FUNZIONE al Trackby: 
  /*trackUser (index:number, user: User):string {
    return user.email;
    ///// => iniettiamo quindi il servizio nel costruttore ()
  }*/
}
