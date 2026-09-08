import { Component, Input } from '@angular/core';
import { User } from '../user-service';

@Component({
  selector: 'app-user',
  standalone: false,
  styleUrl: './user.component.css',
  templateUrl: './user.component.html',
})
export class UserComponent { //il decoratore Input va importato da angular/core su --> dovrebbe fare in automatico quando digito
    @Input() user!: User;
    @Input({required: false,
            alias:  'count',
            transform: (v:number) => v+1
    }) counter: number = 0; // Riceve l'indice dal ciclo del padre
    //devo inizializzare user, lo posso fare nel costruttore, MA PER EVITARE DI METTERE QUESTO BLOCCO CON INIZIALIZZAZIONE VUOTA, 
    //BASTA METTERE IL ! DOPO IL NOME PROPRIETA', QUI user, DICENDO A TYPESCRIPT: fidati, non la inizializzo qui 
    //perchè il dato arriverà dal compoenente tramite @Input()
    /*constructor () {
      this.user = {
        name: '',
        lastName: '',
        fiscalCode: '',
        phone: '',
        province: '',
        email: '',
      }
    }*/
   
}
