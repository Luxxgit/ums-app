import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-signup',
  standalone: false,
  styleUrl: './signup.component.css',
  templateUrl: './signup.component.html',
})
// PER IL signUp usiamo il FORM BUILDER. SEMPRE UN REACTIVE FORM, ma invece che creare un FormGroup come in login, INIETTIAMO IL FORM BUILDER!!!
// indichiamo con esso gli elementi che andiamo ad aggiungere al form e vincolare  nell'html col componente, ma anche passare dei validatori.
export class SignupComponent implements OnInit {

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
      //il primo valore è quello di default, poi possiamo passare dei Validatori, da importare (Validators.email, Validators.max).
      // Quando + di uno mettere in array!!! //username, email, password si riferiscono al nome della direttiva nel form **formControlName**!!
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
//Se qui è submit, Angular ignora completamente le validazioni mentre l'utente sta scrivendo: gli errori scattando quando premo btn Submit
//updateOne: 'change' // Comportamento di default se non specifico: se metto es. password troppo corta, l'app te lo segnala subito.

//error:(error => alert(error.message)) TOLGO COSI E ********** USO MATSNACKBAR!! ***************
//Possiamo passare il msg di errore, label per chiudere, e delle configurazionei es.durata
/*error:(error => this.snackBar.open(error.message, 'Close', {
  duration:5000,
  verticalPosition: 'top',      // Può essere 'top' (in alto) o 'bottom' (in basso)
  horizontalPosition: 'center',  // Può essere 'start', 'center', 'end', 'left', 'right'
  panelClass: ['error-snackbar'] // Ecco la classe personalizzata! ///POSSO METTERE CLASSE QUI POI DA RICHIAMARE LO STILE NEL CSS GLOBALE!!
  })
)
//ok se faccio registrazione con email già nel db, mi dice alert "User email already taken."
//è l'errore che trovo nell'authService di nest-ums dove ho messo metodo RegisterServe e dentro **throw new ConflictException('User email already taken.')**
})   
}
}
}

//in login con "classico FormGroup" era cosi: 
/*this.loginForm = new FormGroup ({
email: new FormControl(), //in automatico qui col form builder sono di tipo FromControl non c'è bisogno di specificarlo
password: new FormControl()
})*/