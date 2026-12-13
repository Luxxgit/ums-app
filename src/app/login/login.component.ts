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

/* pre gestione errori con Interceptor - SweetAlert 
 const {email, password} = this.loginForm.value;
    this.auth.signIn(email, password).subscribe(res  => {
    this.router.navigateByUrl(''); });
  }*/
/*** ///////////////////////// NOTA BENE //////////////////////////////////
In new FormControl('', [Validators.required, Validators.email]) il '' è il primo argomento passato a new FormControl(...) 
In formBuilder.group({ email: ['', ...] }) è il primo elemento dell'array), ed è il valore iniziale del campo quando viene creato il form.
*/