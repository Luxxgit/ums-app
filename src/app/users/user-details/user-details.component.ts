import { Component, OnInit } from '@angular/core';
import { User, UserService } from '../user-service';
import { ActivatedRoute} from '@angular/router';
import { Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-user-details',
  standalone: false,
  styleUrl: './user-details.component.css',
  templateUrl: './user-details.component.html',
})
export class UserDetailsComponent implements OnInit{

  //user: User | null = null;
  user$: Observable<User | null> = of(null); //of() è un operatore rxJS che ritorna un observable del tipo di dato che gli passiamo. Così ho valore di default ma di tipo observable!!
  constructor(private userService: UserService, private route:ActivatedRoute) {
  }
  ngOnInit(): void {   ////// OLTRE A QUI AGGIORNA ANCHE USER-DETAILS.HTML ORA!!!!!
    //con switchMap dirotto l'observable del parametro verso l'observable della chiamata all'api
    //switchMap riceve i parametri che arrivano da paramMap 
    this.user$ = this.route.paramMap.pipe(
      switchMap(param => {
        const theId = param.get('id');
        // Se non c'è l'id o non è un numero valido, esce subito
        const id = Number(theId);
        if(id) {
          return this.userService.getUser(id)
        } else {return of(null)};
      })
    );
  }
}
/* //////////// ActivatedRoute ///////////// (iniettato es. come private route: ActivatedRoute):
È l'oggetto Angular che contiene tutte le informazioni sulla pagina/rotta attualmente aperta nel browser
(es. /users/15 e ti permette di leggere i dati legati a quell'URL.):  parametri nell'URL, query string (?search=...), dati statici della rotta, ecc.*/
/*this.route.paramMap:
Non ti dà subito una "fotografia statica" una tantum, ma un Observable (un flusso che emette valori nel tempo) 
contenente una ParamMap (una mappa chiave-valore dei parametri di rotta, come id, slug, ecc.).
Perché è comodo? Se l'utente è già sulla scheda utente (/users/1) e naviga direttamente verso /users/2, 
paramMap emette subito il nuovo valore senza dover distruggere e ricreare il componente.
RICORDA: param.get('id') restituisce sempre una stringa (oppure null se quel parametro non esiste).
Ecco perché nel tuo codice fai subito const id = Number(theId); per trasformarlo in numero prima di passarlo a getUser(id).*/

/* //////////////////// Router  //////////////////// (iniettato es. come private router: Router):
Serve per navigare / cambiare rotta dal codice TypeScript, ad esempio con this.router.navigate(['/users', id, 'show']) o this.router.navigateByUrl('/users').
*/