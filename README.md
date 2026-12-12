# PhotoSpot

PhotoSpot is a mobile photography guide for Sydney and NSW, built for ITC502 Assessment 3. It helps photographers find places to shoot, plan directions, bookmark locations and preview photos taken or selected on their phone.

## Features

- Browse 19 photography spots across Sydney, the Royal National Park, the Blue Mountains and the NSW South Coast.
- Search by name, area or category and filter the results.
- Open Location Details for shooting ideas and directions, or switch to the regional map from Explore.
- Capture a photo, flip the camera, pick a gallery image or retake from the preview.
- Save and sync private bookmarks using Cloud Firestore.
- Create an email account, sign in, reset a password, edit a display name and sign out.
- Read Reviews and use Write Review to add or edit a rating and comment. Delete your review from the Reviews screen.

## Technology

Expo SDK 58, React Native 0.88, React 19, Expo Router, Expo Camera, Expo ImagePicker, AsyncStorage and the Firebase JavaScript SDK.

## Run on iPhone

Install Node.js and npm, then run these commands from the project directory.

~~~sh
npm ci
npx expo start --go
~~~

On the same network, scan the QR code with the iPhone Camera app and open it in a compatible version of Expo Go. When the phone cannot reach Metro over the local network, use `npx expo start --go --tunnel`.

## Firebase setup

1. In your Firebase project, register a Web app and copy its client configuration.
2. Copy `.env.example` to `.env.local`. Set `apiKey`, `authDomain`, `projectId` and `appId` from the Web app config. Copy `storageBucket` and `messagingSenderId` if available. Restart Metro after editing the file. Expo bundles `EXPO_PUBLIC_` values into the client. Keep passwords, service-account keys and admin credentials out of these variables and the repository.
3. In Firebase Authentication, enable the **Email/Password** sign-in provider.
4. Create a Cloud Firestore database in production mode. Review and publish the supplied `firestore.rules` to the intended project from the Firebase console, or run `firebase deploy --only firestore:rules --project YOUR_PROJECT_ID` with an authenticated Firebase CLI. For an existing database, review how these rules affect its other collections before publishing.
5. Create a test account from PhotoSpot and run the Firebase cases in [TESTING.md](TESTING.md).

The catalogue and photographs ship with the app. Firestore stores private account profiles at `users/{uid}`, private bookmarks under `users/{uid}/saved/{spotId}` and member reviews under `places/{spotId}/reviews/{uid}`. A signed-in member can read reviews and write their own review document. Camera photos remain in the capture or selection preview.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Protected Expo Router tabs and location, map and review routes |
| `screens/` | Authentication, catalogue, map, reviews, saved spots, profile and camera |
| `context/` | Authentication, bookmark persistence and live reviews |
| `components/` | Shared photo rendering and bookmark feedback |
| `data/` | Bundled spot catalogue and search |
| `assets/` | Existing app artwork and spot photos |
| `firebaseConfig.js` | Environment-based Firebase initialization |
| `firestore.rules` and `firebase.json` | Firestore permissions and deployment configuration |


## Screenshots

### Authentication and Onboarding

| Splash Screen | Login | Sign Up |
| --- | --- | --- |
| ![Splash](screenshots/splash.png) | ![Login](screenshots/login.png) | ![Sign Up](screenshots/signup.png) |

### Home and Location Discovery

| Home | Explore | Search |
| --- | --- | --- |
| ![Home](screenshots/home.png) | ![Explore](screenshots/explore.png) | ![Search](screenshots/search.png) |

### Location Details and Navigation

| Location Details | Regional Map |
| --- | --- |
| ![Details](screenshots/details.png) | ![Map](screenshots/map.png) |

### Bookmarks and User Profile

| Saved Locations | Profile |
| --- | --- |
| ![Saved](screenshots/saved.png) | ![Profile](screenshots/profile.png) |

### Community Reviews

| Reviews | Write Review Entry |
| --- | --- |
| ![Reviews](screenshots/reviews.png) | ![Write Review](screenshots/write-review.png) |

### Camera Integration

| Photo Preview |
| --- |
| ![Camera](screenshots/camera.png) |


## Photo credits

Wikimedia Commons photographs were resized for the mobile bundle and may be cropped to fit the screen.

- Dudley Page Reserve by Bengt Nyman, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Dudley_Page_Reserve.jpg)
- Wedding Cake Rock by Chapman Brownlow, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Wedding_Cake_Rock.jpg)
- McMahons Point by Andrew Milling, Public Domain Mark. [Commons file](https://commons.wikimedia.org/wiki/File:Sydney_at_night_from_McMahons_Point.jpg)
- Three Sisters by MrActiniuM, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Three_Sisters_from_echo_point.jpg)
- Bondi Beach by Rabin Tuladhar, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Bondi_Beach.jpg)
- Audley Weir by Chris.sherlock2, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Audley_Weir,_Royal_National_Park.jpg)
- Wendy Whiteley's garden by Sardaka, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:(1)Wendy_Whiteleys_Garden_101.jpg)
- Palm Beach by Kapitan1999, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Palm_Beach_from_the_Barrenjoey_Lighthouse.jpg)
- Barrenjoey Lighthouse by FotoSleuth, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Barrenjoey_Lighthouse.jpg)
- Mrs Macquarie's Chair by Mitch Ames, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Mrs_Macquarie's_Chair_2013.jpg)
- Observatory Hill by Robert Linsdell, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Commons file](https://commons.wikimedia.org/wiki/File:View_from_Observatory_Hill%2C_Sydney_%28483410%29_%289443065214%29.jpg)
- Kirribilli by Kgbo, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Sydney_Harbour_Bridge_seen_from_the_Kirribilli_Lookout%2C_Bradfield_Park%2C_Kirribilli%2C_NSW_07.jpg)
- La Perouse by Adam.J.W.C., [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/). [Commons file](https://commons.wikimedia.org/wiki/File:Bare_island_fort_La_Perouse.jpg)
- Wattamolla Beach by Dicklyon, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Wattamolla_Beach_aerial.jpg)
- Karloo Pools by Philip Terry Graham, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Karloo_Pool%2C_November_2015.jpg)
- Figure Eight Pools by Chapman Brownlow, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Figure_Eight_Pool.jpg)
- Wentworth Falls by Diliff, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Upper_Wentworth_Falls_3%2C_NSW%2C_Australia_-_Nov_2008.jpg)
- Hanging Rock by Sardaka, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Hanging_Rock_Blue_Mountains.jpg)
- Kiama Blowhole by Vuj606, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Commons file](https://commons.wikimedia.org/wiki/File:Kiama_Blowhole_in_Action.jpg)

See [TESTING.md](TESTING.md) for validation results and [ASSESSMENT-CHECKLIST.md](ASSESSMENT-CHECKLIST.md) for submission status.
