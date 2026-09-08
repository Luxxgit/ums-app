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
  /* TOLGO PERCHè METTO SINTASSI PARAMETER PROPERTIES: private userService: UserService;*/
  /* stai dicendo a TypeScript semplicemente:
   "La variabile userService deve contenere un oggetto istanziato dalla classe UserService."
   Questo definisce solo il tipo e dice a TypeScript quali proprietà e metodi ci si aspetta che quell'oggetto abbia.
  */// SINTASSI PARAMETER PROPERTIES: 
  constructor (private userService: UserService){}
  ngOnInit () {
    console.log('view inizialized -- NGONIT()')
    this.users = this.userService.getUser();
  }
  // SE HO VECCHIO *ngFor, devo passare una FUNZIONE al Trackby: 
  /*trackUser (index:number, user: User):string {
    return user.email;
    ///// => iniettiamo quindi il servizio nel costruttore ()
  }*/

  //deleteUser(user:User):void {alert (user.email)}; PROVO A VEDERE SE FUNZIONA IL CLICK SUL PULSANTE DELETE/
  //////////////// SE CANCELLO L'UTENTE ATTRAVERSO QUESTO COMPONENTE, NON MODIFICANDO ARRAY DI SERVICE CHE è INIETTATO,
  // A OGNI AGGIORNAM PAGINA L'UTENTE RICOMPARE !!!!!!!
  //!!!!!!!!!!!!!!!!!!!!!!! SPOSTO LA CANCELLAZIONE NEL SERVIZIO, COSI CHE SIA PERMANENTE E NON SI ANNULLI A OGNI REFRESH DI PAGINA !!!!!!!!!!!!!!!!!!!!!!!
  /*deleteUser(user:User) {
    this.users = this.users.filter (ele => ele.fiscalCode !== user.fiscalCode);
  }*/ 

  deleteUser(user:User) {
    this.userService.deleteUser(user); // Cancella nel servizio
    this.users = this.userService.getUser(); // Aggiorna la vista locale
  }
}
