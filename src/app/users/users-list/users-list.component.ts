import { Component , EventEmitter, OnInit, Output, Input, inject} from '@angular/core';
import { User, UserService } from '../user-service';
import { Router } from '@angular/router';
import { Observable, of, Subscribable, Subscription } from 'rxjs';

@Component({ 
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
export class UsersListComponent  {
  users$: Observable<User[]> = of([]);
  loadUsers: Subscription;

  constructor(private userService:UserService, private router: Router) {
    //this.users$ = this.userService.getUsers(); non mi serve più qui diretta, faccio fare al behaviorsubject!!!!!!
    this.loadUsers= this.userService.usersSubject.subscribe(res => {
      if(res) {
        this.users$ = this.userService.getUsers();
      }
    })
    
  }
  deleteUser(user: User):void {
    this.userService.userDeleted.next(user);
  }
}