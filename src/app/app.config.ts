// import { ApplicationConfig, importProvidersFrom } from '@angular/core';
// import { provideRouter } from '@angular/router';

// import { routes } from './app.routes';
// import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// import { provideFirebaseApp } from '@angular/fire/app';
// import { provideFirestore } from '@angular/fire/firestore';
// import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore';
// import { environment } from '../environments/environment';
// import { getAuth, provideAuth } from '@angular/fire/auth';
// import { AuthRoutingModule } from './auth/auth-routing.module';
// import { StoreModule, provideStore } from '@ngrx/store';
// import { reducers } from './app.reducer';
// import { trainingReducer } from './training/training.reducer';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideRouter(routes),
//     importProvidersFrom(AuthRoutingModule),
//     provideAnimationsAsync(),
//     provideFirebaseApp(() => initializeApp(environment.firebase)),
//     provideFirestore(() => getFirestore()),
//     provideAuth(() => getAuth()),
//     provideStore(reducers),
//     importProvidersFrom(StoreModule.forFeature('training', trainingReducer)),
//   ],
// };

import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideFirebaseApp } from '@angular/fire/app';
import { provideFirestore } from '@angular/fire/firestore';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../environments/environment';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { AuthRoutingModule } from './auth/auth-routing.module';
import { StoreModule } from '@ngrx/store';
import { reducers } from './app.reducer';
import { trainingReducer } from './training/training.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(AuthRoutingModule),
    provideAnimationsAsync(),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
    importProvidersFrom(StoreModule.forRoot(reducers)), // Correctly provide the root store module
    importProvidersFrom(StoreModule.forFeature('training', trainingReducer)), // Provide the feature module
  ],
};
