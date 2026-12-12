import { Component, EventEmitter, OnInit, Output, Input, inject } from '@angular/core';
import { User, UserService } from '../user-service';
import { Router } from '@angular/router';
import { filter, Observable, of, Subscribable, Subscription, switchMap } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-users-list',
  standalone: false,
  styleUrl: './users-list.component.css',
  templateUrl: './users-list.component.html',
})
export class UsersListComponent {

  private authService = inject(AuthService);
  private userService = inject(UserService);
  
  //questo observable lo risolvo nel template di users-list.component.html (utente è loggato?)
  public isLoggedIn$ = this.authService.isLoggedIn$;

  users$: Observable<User[]> = this.userService.usersSubject.pipe(
    filter((shouldLoad) => shouldLoad),
    switchMap(() => this.userService.getUsers())
  );

  deleteUser(user: User): void {
    this.userService.userDeleted.next(user);
  }
  /* OLD METHOD, NOT OK,  FIXED users$: Observable<User[]> = of([]);
  loadUsers: Subscription;
  constructor(private userService:UserService) {
    //this.users$ = this.userService.getUsers(); non mi serve più qui diretta, faccio fare al behaviorsubject!!!!!!
    this.loadUsers= this.userService.usersSubject.subscribe(res => {
      if(res) {
        this.users$ = this.userService.getUsers();
      }
    })
    
  }*/

}