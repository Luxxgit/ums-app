import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { User, UserService } from '../user-service';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-user-form',
  standalone: false,
  styleUrl: './user-form.component.css',
  templateUrl: './user-form.component.html',
})
export class UserFormComponent implements OnInit { //ricordati di importare sia Input che Interface User!!!
  // cosi quando in app.html ricevo userUpdate in user-form.component.html avrò accesso ai dati dell'utente!!!
  //@Input() user: User | null = null; 
  // CON LE ROTTE user NON è PIU UN PARAMETRO IN @Input() user: Partial<User> = {}; //DEVO POI POPOLARE users -> con UserService
  user: User | null = null;
  //@Output() updateUser = new EventEmitter <User>(); Non mi serve piu dopo che gestito con rotte
  // PER SALVARE I DATI IN USERSERVICE MI SERVE USERSERVICE!! poi nello UserService creo un metodo per aggiornare l'utente! simile a quello della cancellazione
  //ATTIVIAMO ROTTA CON ACTIVATEROUTE 
  constructor (private userService: UserService, private route:ActivatedRoute, private router:Router) {}

  ngOnInit(): void { // questo serve per POPOLARE la PRIMA VOLTA IL MIO FORM SU CUI CLICCO DALLA LISTA UTENTI
    this.route.paramMap.subscribe( params => {
      const id = Number(params.get('id')); 
      this.user = this.userService.getUser(id);  
    })
  }
  onSubmitForm(f: NgForm) {
    const userUpdated = {...f.value, id: this.user?.id ?? 0}
    // this.updateUser.emit(userUpdated); lo gestivo in app.html + app.ts, devo cambiare questa cosa

    // this.userService.updateUser(userUpdated); ////// con Subject, non chiamiamo il servizio, facciamo fare all'APP! come per gli eventi emitter!!
    
    this.userService.userUpdated.next(userUpdated); //sarà app ad ascoltare quel valore, app che ha già il metodo pronto
    this.router.navigateByUrl('/users');  
  }
}

