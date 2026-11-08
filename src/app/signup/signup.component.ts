import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: false,
  styleUrl: './signup.component.css',
  templateUrl: './signup.component.html',
})
 // CON SIGN-UP intendo REGISTRAZIONE: creo account per la prima volta.
// PER IL signUp usiamo il FORM BUILDER. SEMPRE UN REACTIVE FORM, ma invece che creare un FormGroup come in login, INIETTIAMO IL FORM BUILDER!!!
// indichiamo con esso gli elementi che andiamo ad aggiungere al form e vincolare  nell'html col componente, ma anche passare dei validatori.
export class SignupComponent implements OnInit {

  public signupForm: FormGroup;
  
  constructor(private authService:AuthService, private formBuilder:FormBuilder, private router: Router ) {

    this.signupForm = formBuilder.group({
      //il primo valore è quello di default, poi possiamo passare dei Validatori, da importare (Validators.email, Validators.max).
      // Quando + di uno mettere in array!!! //username, email, password si riferiscono al nome della direttiva nel form **formControlName**!!
      username: ['', [Validators.required, Validators.minLength(4)]], 
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    
    }, {
      updateOn: 'change' 
      //Decide quando Angular deve controllare le validazione
      //Se qui è submit, Angular ignora completamente le validazioni mentre l'utente sta scrivendo: gli errori scattando quando premo btn Submit
      //updateOne: 'change' // Comportamento di default se non specifico: se metto es. password troppo corta, l'app te lo segnala subito.
    })
  }

  ngOnInit(): void {

  }

  signup() {
    if(this.signupForm.valid) {
      const {username, email, password} = this.signupForm.value;
      this.authService.signUp(username, email, password).subscribe(res => {
        this.router.navigateByUrl('')
      })
      //this.router.navigate(['/']);
    }
  }
}

//in login con "classico FormGroup" era cosi: 
/*this.loginForm = new FormGroup ({
  email: new FormControl(), //in automatico qui col form builder sono di tipo FromControl non c'è bisogno di specificarlo
  password: new FormControl()
})*/