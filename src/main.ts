import { bootstrapApplication } from '@angular/platform-browser';
import { BuscadorPalabras } from './app/buscador-palabras/buscador-palabras';

import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
bootstrapApplication(BuscadorPalabras)
  .catch(err => console.error(err));