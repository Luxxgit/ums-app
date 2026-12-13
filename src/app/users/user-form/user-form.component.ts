import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { User, UserService } from '../user-service';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, switchMap } from 'rxjs';
@Component({
  selector: 'app-user-form',
  standalone: false,
  styleUrl: './user-form.component.css',
  templateUrl: './user-form.component.html',
})
export class UserFormComponent implements OnInit { //ricordati di importare sia Input che Interface User!!!
  //user: User | null = null; devo avere un observable dopo che cambiato getUser() come chiamata ad API in service!!
  user$: Observable<User | null> = of(null);
  constructor (private userService: UserService, private route:ActivatedRoute, private router:Router) {}

  ngOnInit(): void { // questo serve per POPOLARE la PRIMA VOLTA IL MIO FORM SU CUI CLICCO DALLA LISTA UTENTI
    // FACCIO UGUALE A COME HO FATTO IN USER-DETAIL PER SWITCHMUP E RITORNO DELL'OBSERVABLE $USER !!!!!! AGGIORNA ANCHE USER-FORM.HTML !!!!
    this.user$ = this.route.paramMap.pipe(
      switchMap(param => {
        const theId = param.get('id');
        // Se non c'è l'id o non è un numero valido, esce subito
        const id = Number(theId);
        if(id) {
          return this.userService.getUser(id)
        } else {return this.initUser()};
      })

      
    );
    /*this.route.paramMap.subscribe( params => {
      const segment = params.get('id');
      if(!segment) { 
        this.initUser();
        return;
      }
      const id = Number(segment); // se c'è l'id nella rotta, lo trasforma in un numero e ne prende i dati (vedi funzione in service!!)
      this.user = this.userService.getUser(id);  
    })*/
  }
  onSubmitForm(f: NgForm) {// per risolvere errore this.users? in questa sezione (dopo aggiornamento a user$) --> metto campo hidden nel form!
    const id = f.value.id ?? 0;
    //const userUpdated = {...f.value, id}
    const userUpdated = {...f.value}
    if(!id) {
      // Se è un nuovo utente, strappiamo via l'id prima di mandarlo al server (POST)
      delete(userUpdated.id);
      this.userService.userCreated.next(f.value); // poi creiamo però createUser() in user.service.ts che sarà poi chiamato da ------app.ts
    } else {
      // Se è una modifica, l'id c'è già ed è pronto per il PUT
      this.userService.userUpdated.next(userUpdated); //sarà app ad ascoltare quel valore, -------app.ts che ha già il metodo pronto
      // !!!!!!!!! ATTENTA !!!!!!!!!
      // in realtà è per ereditare vecchi passaggi di svilupp ed per esercitarmi E FARE ESEMPIO USO DI SUBJECT, SUBSCRIPTION E UNSUBSCRIBE che passiamo per app.ts, 
      // ma se no 
      // basta fare this.userSErvice.updateUser(userUpdated) !!!!!!!!!!!!!!! E COSI NON è PIU UN GINEPRAIO DI PASSAGGI CON APP.TS E SERVICE!!!!!!
    }
    this.router.navigateByUrl('/users');  
  }
  private initUser(): Observable<User> {
    return of({
      id: 0 ,
      name: '',
      lastName: '',
      fiscalCode: '',
      phone: '',
      province: '',
      email: '',
    })
  }
}

