import { Component, Input } from '@angular/core';
import { User } from '../user-service';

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
}
