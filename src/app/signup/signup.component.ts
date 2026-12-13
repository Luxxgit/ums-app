import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
//import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-signup',
  standalone: false,
  styleUrl: './signup.component.css',
  templateUrl: './signup.component.html',
})
export class SignupComponent implements OnInit {
  showPassword = false;
  public signupForm;

  constructor(
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
    //private snackBar: MatSnackBar
  ) {

    this.signupForm = formBuilder.nonNullable.group({
      username: ['', [Validators.required, Validators.minLength(2)]],
      //Validators.pattern(/^[A-Za-zÀ-ÿ\s]+$/),
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    }, {
      updateOn: 'change'
    })
  }

  ngOnInit(): void {
  }

  signup() {
    console.log(this.signupForm)

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    
    const { username, email, password } = this.signupForm.getRawValue();
    //this.authService.signUp(username, email, password).subscribe(res => { modifico per aggiunta gestione errori con INTERCEPTOR.

    this.authService.signUp({ username, email, password }).subscribe({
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
//updateOn: ' '
// Decide quando Angular deve controllare le validazione