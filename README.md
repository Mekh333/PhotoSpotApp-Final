# PhotoSpot

PhotoSpot is a mobile photography guide for Sydney and NSW, built for ITC502 Assessment 3. It helps photographers find places to shoot, plan directions, bookmark locations and preview photos taken or selected on their phone.

## Features

- Browse McMahons Point, the Blue Mountains, Bondi Beach, Royal National Park and Wendy Whiteley's Secret Garden.
- Search by name, area or category and filter the results.
- Open spot details for a photograph, shooting ideas, photo credit and directions.
- Capture a photo, flip the camera, pick a gallery image or retake from the preview.
- Save bookmarks on the device in guest mode or sync them to an account using Cloud Firestore.
- Create an email account, sign in, reset a password, edit a display name and sign out.
- Sign in to read reviews and add, edit or delete one rating and review per spot.

## Technology

Expo SDK 58, React Native 0.88, React 19, Expo Router, Expo Camera, Expo ImagePicker, AsyncStorage and the Firebase JavaScript SDK.

## Run on iPhone

Install Node.js and npm, then run these commands from the project directory.

~~~sh
npm ci
npx expo start --go
~~~

On the same network, scan the QR code with the iPhone Camera app and open it in a compatible version of Expo Go. When the phone cannot reach Metro over the local network, use `npx expo start --go --tunnel`. Select **Continue as guest** for a demonstration that includes the catalogue, details, local bookmarks and camera.

## Firebase setup

1. In your Firebase project, register a Web app and copy its client configuration.
2. Copy `.env.example` to `.env.local`. Match the four variables to the Web app's `apiKey`, `authDomain`, `projectId` and `appId` values. Restart Metro after editing the file. Expo bundles `EXPO_PUBLIC_` values into the client. Keep passwords, service-account keys and admin credentials out of these variables and the repository.
3. In Firebase Authentication, enable the **Email/Password** sign-in provider.
4. Create a Cloud Firestore database in production mode. Review and publish the supplied `firestore.rules` to the intended project from the Firebase console, or run `firebase deploy --only firestore:rules --project YOUR_PROJECT_ID` with an authenticated Firebase CLI. For an existing database, review how these rules affect its other collections before publishing.
5. Create a test account from PhotoSpot and run the Firebase cases in [TESTING.md](TESTING.md).

The catalogue and photographs ship with the app. Firestore stores private bookmarks under `users/{uid}/saved/{spotId}` and member reviews under `places/{spotId}/reviews/{uid}`. A signed-in member can read reviews and write their own review document. Guest bookmarks stay on the local device, separate from account bookmarks. Camera photos remain in the capture or selection preview.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Protected Expo Router routes, tabs and spot detail route |
| `screens/` | Authentication, catalogue, details, saved spots, profile and camera |
| `context/` | Authentication state and bookmark persistence |
| `components/` | Shared photo rendering and bookmark feedback |
| `data/` | Bundled spot catalogue and search |
| `assets/` | Existing app artwork and spot photos |
| `firebaseConfig.js` | Environment-based Firebase initialization |
| `firestore.rules` and `firebase.json` | Firestore permissions and deployment configuration |

## Screenshots

| Screen | Assessment capture |
| --- | --- |
| Home and Explore | Add screenshots of featured spots and an active search |
| Spot details | Add a screenshot showing the photo and actions |
| Saved and Profile | Add screenshots showing a bookmark and profile settings |
| Camera | Add a screenshot of the image preview on iPhone |

## Photo credits

Wikimedia Commons photographs were resized for the mobile bundle and may be cropped to fit the screen.

- McMahons Point by Andrew Milling, Public Domain Mark. [Commons file](https://commons.wikimedia.org/wiki/File:Sydney_at_night_from_McMahons_Point.jpg)
- Three Sisters by MrActiniuM, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Three_Sisters_from_echo_point.jpg)
- Bondi Beach by Rabin Tuladhar, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Bondi_Beach.jpg)
- Audley Weir by Chris.sherlock2, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Audley_Weir,_Royal_National_Park.jpg)
- Wendy Whiteley's garden by Sardaka, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:(1)Wendy_Whiteleys_Garden_101.jpg)

See [TESTING.md](TESTING.md) for validation results and [ASSESSMENT-CHECKLIST.md](ASSESSMENT-CHECKLIST.md) for submission status.
