import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
//import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent /*implements OnInit*/ {

  showPassword = false;

  constructor(private auth: AuthService, private router: Router) { };
  //loginForm: FormGroup = new FormGroup({ tolgo la tipizzazione generica così TypeScript attiva i Typed Forms (il controllo rigoroso dei tipi)
  loginForm = new FormGroup({
    email: new FormControl(
      '', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }
    ),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    })
  });

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    console.log(this.loginForm);
    const { email, password } = this.loginForm.getRawValue();
    this.auth.signIn(email, password).subscribe({
      next: () => {
        this.router.navigateByUrl('');
      },
      //Qui ************uso libreria alternativa a MatSnackBar, ovvero SWEETALERT2 **************
      error: (error => Swal.fire({
        title: 'Error!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Close'
      }))
    });

  }
}
