# ITC502 Assessment 3 checklist

| Requirement | Status | Evidence |
| --- | --- | --- |
| Complete planned screens | Implemented | Splash, login, signup, Home, Explore, details, Camera, Saved and Profile |
| Responsive layout and consistent UI | Implemented, device review pending | Safe-area handling, scrollable content, existing palette and width constraints |
| Interactive features and navigation | Implemented, device review pending | Protected routes, five tabs, search, details, directions and profile actions |
| Camera and gallery | Implementation preserved, regression test pending | Capture, front/rear switching, gallery selection, preview and retake |
| Firebase Firestore | Implemented, live verification pending | Per-account bookmarks and per-spot ratings/reviews with scoped rules |
| Test the app and fix errors | Automated checks recorded, manual checks pending | [TESTING.md](TESTING.md) |
| GitHub repository and README | Local repository and documentation prepared | GitHub publication and screenshots pending |
| Final submission and demonstration | Pending | Configure Firebase, complete the iPhone test pass, add screenshots and submit |

## Demonstration sequence

1. Open the app in Expo Go and continue as guest. Search for Bondi and open its details.
2. Open directions and return to PhotoSpot. Save the spot, verify it on Saved, then remove it.
3. Capture a photo, switch cameras, retake the photo and preview a gallery image.
4. With Firebase configured, sign in, save a spot, submit and edit a review, and sign out. Sign back in to confirm that the bookmark persists.
5. Capture assessment screenshots using demo account data and update the testing record.
