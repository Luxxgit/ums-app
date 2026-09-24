import { Component } from '@angular/core';
import { User } from '../users/user-service';


@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  user: User | null = null;

}
