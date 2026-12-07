import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})

// CON SIGN-IN intendo IL LOGIN: ho già un account e voglio semplicemente entrare nella mia area riservata
export class LoginComponent /*implements OnInit*/ {

  constructor(private auth: AuthService, private router: Router) { };
  // non ho dipendenze da @Input() o dati ricevuti dopo:  posso inizializzare direttamente nella proprietà, i campi inizializzati li vengono creati quando è istanziata
  // la classe (prima ancora di constructor e ngOnInit, quindi quando Angular fa il binding del template [formGroup ="loginForm"] il form esiste già.
  loginForm: FormGroup = new FormGroup({
      email: new FormControl(),
      password: new FormControl()
  });

  /*ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl(),
      password: new FormControl()
    })
  }*/
  //Il mondo RxJS (con le .subscribe) che sto usando: qui non metto prima async perchè La funzione .subscribe() gestisce già tutto da sola in modo asincrono tramite i flussi. 
  //Non ha bisogno di async o await davanti.
  //Il mondo JavaScript Moderno (con async / await e le Promise): Si usa quando scrivi codice sequenziale con la parola chiave await.
  login() {
    console.log(this.loginForm);

    const { email, password } = this.loginForm.value;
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
  }
>*/

/*** ///////////////////////// NOTA BENE //////////////////////////////////
In new FormControl('', [Validators.required, Validators.email]) il '' è il primo argomento passato a new FormControl(...) 
In formBuilder.group({ email: ['', ...] }) è il primo elemento dell'array), ed è il valore iniziale del campo quando viene creato il form.
*/