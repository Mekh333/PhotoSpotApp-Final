# PhotoSpot test record

Validation date 1 December 2026. Automated checks ran on Windows with Node.js 24 and Expo SDK 58.

## Actual results

| Check | Result | Evidence |
| --- | --- | --- |
| JavaScript lint | Pass | `node node_modules/eslint/bin/eslint.js .` exited 0 using the Expo ESLint configuration. The Expo lint wrapper failed when it tried to resolve the Windows npm launcher, so ESLint ran directly. |
| TypeScript compiler | Pass | `npx tsc --noEmit` exited 0. The application source is JavaScript and the configuration leaves global `checkJs` disabled. |
| iOS JavaScript and asset export | Pass | `npx expo export --platform ios --output-dir dist` exited 0 and included all five spot photographs. |
| Android JavaScript and asset export | Pass | `npx expo export --platform android --output-dir dist/android` exited 0 and included all five spot photographs. |
| Expo Go development server | Pass | Metro started in Expo Go mode and served an iOS manifest over HTTP 200 for `exposdk:58.0.0`. |
| Catalogue and search | Pass | Programmatic assertions verified five unique spot IDs, mixed-case multiword search, category inclusion and exclusion, an empty result and JPEG headers for all five photos. |
| Firebase emulators | Pass | Two accounts were created. Tests verified owner bookmark create, list and delete, rejection of other-account reads and writes, guest denial, invalid spot rejection, review create and update, member review reads, rating validation and review ownership. |
| Git ignore rules | Pass | Git ignored generated Android and Expo files, build output and local Firebase environment configuration. |
| Expo Doctor | 19 of 20 checks passed | The version check recommended Expo `~58.1.0` and found `58.0.23`. The project stays on its existing Expo and React Native versions. |
| Dependency audit | High threshold passed | Four moderate findings remain in the Expo tooling dependency chain. The audited tree reported zero high or critical findings. |

Rerun Firebase integration tests with Java installed. The `demo-` project ID keeps this test local.

~~~sh
npx --yes firebase-tools@14.27.0 emulators:exec --only auth,firestore --project demo-photospot "node tests/firestore.mjs"
~~~

## Manual verification pending

| Case | Steps | Expected result |
| --- | --- | --- |
| iPhone launch and navigation | Scan the Metro QR code with an iPhone. Sign in and visit all five tabs. Open a spot, switch to Map or Reviews, and go back. | Expo Go opens the app. Tab order and back navigation work, with the selected spot preserved. |
| Search and photos | Search for `Bondi`, choose Nature, clear the query, then open the Secret Garden. | Results reflect both filters. The empty state appears for incompatible filters. The correct photograph and credit appear on the details screen. |
| Map handoff | Open Directions from an iPhone, return to the app, and repeat on Android if available. | Apple Maps or Google Maps opens with the intended destination and the app resumes the spot screen. |
| Saved spots | Bookmark two spots, check Recently saved and Name A–Z, relaunch Expo Go and remove one bookmark. | Both sort orders work, sign-in and bookmarks are restored, and removal updates all screens. |
| Camera regression | Grant camera access, capture a photo, retake, switch to the other camera and capture again. Pick a gallery image, then cancel a second picker. | Both cameras capture and preview. Retake restores the camera. Gallery selection opens in preview and cancel keeps the prior state. |
| Camera permission denied | Deny access and try selecting from the gallery. | The permission screen offers a gallery option. |
| Live authentication | Configure Firebase and create a test account. Sign out, try invalid credentials, sign in and request a password reset. | Navigation follows authentication state, invalid credentials show an error and the reset email arrives. |
| Live profile and Firestore | Change the display name, save a spot, restart, and verify both. Open another account and inspect its saved list. | The name and correct account's bookmark persist. Other accounts have separate saved lists. |
| Live ratings and reviews | Submit a rating and comment, edit it, view it from another account, then delete it on the original account. | The average and count update and a second account sees the published text. |
| Error recovery | Disconnect networking or use a project without deployed rules, then reconnect or repair configuration and retry. | Firebase-dependent operations present actionable feedback where the service reports an error. |
| Submission evidence | Capture screenshots after the device test, review the repository files and submit the required deliverables. | The images and checklist match the finished application. |

No physical iPhone session or live Firebase deployment was used for this validation. The emulator results cover the test clients and database rules.
