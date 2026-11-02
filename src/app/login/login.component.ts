import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  
  constructor (private auth: AuthService){};


  loginForm: FormGroup = new FormGroup({});

  ngOnInit(): void {

    this.loginForm = new FormGroup ({
      email: new FormControl(),
      password: new FormControl()
    })
  }

  login() {
    //console.log(this.loginForm);
    const {email, password} = this.loginForm.value;
    this.auth.signIn(email, password);
  }
}
