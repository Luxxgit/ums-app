import { Component } from '@angular/core';
import { User } from '../users/user-service';
import { AuthService, UserData } from '../services/auth.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';


@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {

  public isLoggedIn$: Observable<boolean>;
  public user: UserData | null = null;

    constructor(private authService: AuthService , private router: Router) {

    this.isLoggedIn$ = authService.isLoggedIn$; //questo observable lo risolvo nel template di navbar.component.html (utente è loggato?)

    authService.currentUser$.subscribe(user => { // questo observable lo risolvo subito
      this.user = user;

    })
  }
  
  login(): void {
    this.router.navigate(['/login']);
  }
  logout() {
    this.authService.logOut();
    this.router.navigate(['/login'])
  }
  signup() {
    this.router.navigate(['/signup']);
  }
}
