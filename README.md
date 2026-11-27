# AutoStation

## Features
- Splash screen showing the app icon
- Register and login with Firebase Authentication (stays logged in)
- Browse car brands and models by year, using the NHTSA vPIC vehicle API
- VIN decoder: enter a 17-character VIN to get the car's specs
- Add cars to a personal garage with nickname, colour, mileage and notes
- Edit car details and add or delete service records (e.g. oil change, cost, odometer)
- Profile screen with totals: cars, services and money spent
- Real-time data sync with Firebase Firestore

## Tech stack
| Area | Tool |
|---|---|
| Framework | React Native with Expo |
| Authentication | Firebase Auth (email/password) |
| Database | Firebase Firestore |
| Navigation | React Navigation (stack + bottom tabs) |
| UI library | React Native Paper |
| External API | NHTSA vPIC (free, no API key) |

## Screens
Splash, Login, Register, My Garage, Browse Cars, Models, Add Car,
Car Details, VIN Decoder, Profile.

## Project structure
    App.js                  app entry (theme + auth provider)
    index.js                registers the root component
    src/config.js           Firebase configuration
    src/firebase.js         Firebase initialisation
    src/context/            AuthContext (login state)
    src/services/           cars.js (API) and garage.js (Firestore)
    src/screens/            all app screens
    src/navigation/         stack and tab navigation

## Getting started
1. Clone the repo and run `npm install`
2. Create a Firebase project, enable Email/Password sign-in and create a Firestore database
3. Paste your Firebase web config into `src/config.js`
4. Run `npx expo start` and scan the QR code with Expo Go

## Firestore data model
    users/{uid}                      profile (name, email)
    users/{uid}/garage/{carId}       make, model, year, nickname, colour,
                                     mileage, notes, services[]

## Firestore security rules
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /users/{uid}/{document=**} {
          allow read, write: if request.auth != null && request.auth.uid == uid;
        }
      }
    }
