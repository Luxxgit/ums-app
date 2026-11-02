import { Component } from '@angular/core';
import { User } from '../users/user-service';
import { AuthService } from '../services/auth.service';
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
  constructor(private authService: AuthService , private router: Router) {
    this.isLoggedIn$ = authService.isLoggedIn$;
  }

 login(): void {
    this.router.navigate(['/login']);
  }
  logout() {
    this.authService.logOut();
    this.router.navigate(['/'])
  }
  signup() {
    this.router.navigate(['/signup']);
  }

}
