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
