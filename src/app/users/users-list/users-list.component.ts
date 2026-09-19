import { Component , EventEmitter, OnInit, Output, Input} from '@angular/core';
import { User , UserService } from '../user-service'; // importiamo anche UserService
import { UserFormComponent } from '../user-form/user-form.component';
@Component({ 
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
export class UsersListComponent implements OnInit {
  @Input () users: User[] = [];
  @Output () userDeleted = new EventEmitter<User>();
  @Output () userToBeUpdated = new EventEmitter<User>();

  ngOnInit () {
    console.log('view inizialized -- NGONIT()')
  }
  deleteUser(user: User):void {
    this.userDeleted.emit(user); // ok cosi emettiamo l'evento e l'ascoltatore sarebbe il componente padre ovvero app, quindi vado in app.html
  }
  updateUser(user: User): void {
    this.userToBeUpdated.emit(user);
  }
}
