import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';

platformBrowser().bootstrapModule(AppModule, {
  
})
  .catch(err => console.error(err));


  
/* SE VOGLIO CHE SIA TUTTO STANDALONE INGNORANDO PROPRIO IL FILE APP.MODULE.TS
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // Il tuo componente principale standalone
bootstrapApplication(App)
  .catch((err) => console.error(err)); */