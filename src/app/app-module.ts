import { NgModule, ApplicationRef, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { UsersModule } from './users/users-module';
//import { ThemeTogglerComponent } from './theme-toggler/theme-toggler.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignupComponent } from './signup/signup.component';
import { authInterceptor } from './services/auth-interceptor';
//import { MatSnackBarModule } from '@angular/material/snack-bar';
@NgModule({
  declarations: [
    // I componenti tradizionali vanno qui //
    App, // Il componente radice (<app-root>)
    //ThemeTogglerComponent, // Il selettore del tema (es. dark/light)
    NavbarComponent, // La barra di navigazione in alto
    FooterComponent, // Il piè di pagina
    LoginComponent,
    SignupComponent,
  ], //// <-- Contiene i componenti "globali" o di layout della tua applicazione, ovvero quelli che non appartengono a un sotto-modulo specifico (come UsersModule).
  // e che comunque appartengono a questo specifico modulo.
  imports: [
    //HttpClientModule // USATO NEL CORSO MA DEPRECATO NELLE ULTIME VERSIONI DI ANGULAR!!
    //MatSnackBarModule,
    BrowserModule, // Modulo fondamentale di Angular per il browser (fornisce direttive base come *ngIf, *ngFor)
    AppRoutingModule, // Il modulo con la configurazione delle rotte principali
    UsersModule,
    FormsModule,
    ReactiveFormsModule,

  ], //// <-- Contiene gli altri moduli (NgModule) necessari per far funzionare l'applicazione a livello globale.
  /* Metti a disposizione dell'intera applicazione i componenti esportati da UsersModule (quelli registrati nei suoi exports, 
  come UsersListComponent o UserFormComponent).
  Colleghi le rotte definite in UsersRoutingModule al sistema di navigazione principale.*/
  providers: [
    //provideHttpClient(), // NOTA: IMPORTATO ANCHE SOPRA,RICORDA!! import { provideHttpClient } from '@angular/common/http'!!
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    provideBrowserGlobalErrorListeners(), // Intercetta gli errori globali nel browser
    provideClientHydration(), // Abilita la "Hydration" per Angular SSR (Server-Side Rendering)
  ],
  // <-- Contiene i servizi globali o le configurazioni di sistema fornite tramite le nuove API di Angular (come quelle per l'SSR e la gestione degli errori).
  bootstrap: [App],
  // <-- Indica ad Angular qual è il componente da cui deve partire l'applicazione all'avvio.
})
export class AppModule {}
/*
In sintesi: UsersModule impacchetta e isola tutta la logica di gestione degli utenti,
mentre AppModule lo "importa" e lo unisce al resto del layout (Navbar, Footer, AppRoutingModule).
*/
