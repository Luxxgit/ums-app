import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { User, UserService } from '../user-service';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-user-form',
  standalone: false,
  styleUrl: './user-form.component.css',
  templateUrl: './user-form.component.html',
})
export class UserFormComponent { //ricordati di importare sia Input che Interface User!!!
  // cosi quando in app.html ricevo userUpdate in user-form.component.html avrò accesso ai dati dell'utente!!!
  //@Input() user: User | null = null; 
  @Input() user: Partial<User> = {};
  @Output() updateUser = new EventEmitter <User>();
  // PER SALVARE I DATI IN USERSERVICE MI SERVE USERSERVICE!! poi nello UserService creo un metodo per aggiornare l'utente! simile a quello della cancellazione
  userService = inject (UserService);
  //oppure iniezione in costruttore constructor(private userService: UserService) {}
  onSubmitForm(f: NgForm) {
    //console.log(form.value); se non abbiamo bisogno di tutto il form invece di onSubmit(form: NgForm) prendiamo solo user: User:user e prenderci user.value
    //===> nel form: onSubmitForm(userForm.value)
    //console.log(form);
    //console.log(user);
    const userUpdated = {...f.value, id: this.user.id ?? 0}
    this.updateUser.emit(userUpdated);
  }
}
