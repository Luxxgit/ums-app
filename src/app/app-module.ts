import { NgModule, ApplicationRef, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
//import { UsersComponent } from './users/users.component'; NOTA: UNA VOLTA CHE CREO CARTELLA DEL MODULO, IMPORTO QUELLA NONIL SINGOLO FILE ;)
import { UsersModule } from './users/users-module';
import { ThemeTogglerComponent } from './theme-toggler/theme-toggler.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [
    // I componenti tradizionali vanno qui //
    App, // COMMENTO SE ANCHE APP è STANDALONE
    ThemeTogglerComponent,
    NavbarComponent,
    FooterComponent,
    //UsersComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    //App,           // <-- Componente Standalone
    //UsersComponent // <-- Componente Standalone
    UsersModule,
  ],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
  //bootstrap: [App]  se passo da NgModule e App è standalone in imports NON POSSO COMUNQUE mettere in array NgModule un componente standalone: devo mettere in riga sotto
})
export class AppModule {
  // Questo metodo dice ad AppModule di avviare il componente Standalone 'App'
  //ngDoBootstrap(appRef: ApplicationRef) {
  // appRef.bootstrap(App);
  //}
}

// !!!!!!!!!!!!!!!!!!!  ATTENZIONE CHE SE DISATTIVO TUTTO QUI, DEVO SISTEMARE ANCHE IL FILE MAIN.TS PER DIRGLI CHE ANGULAR AVVII L'APP
// PARTENDO DIRETTAMENTE DAL COMPONENTE APP, IGNORANDO DEL TUTTO IL FILE APPMODULE.TS !!!!!!!!!!!!!!!!!!!

/// ALTRIMENTI SE VOGLIO CHE SIA TUTTO STANDALONE MA FARLO COMUNQUE GESTIRE DA NGMODULE PERCHè IL PROGETTO ERA PARTITO NON STANDALONE
// SPOSTO SOLO I COMPONENTI DA "DECLARATIONS" A "IMPORTS"
//
