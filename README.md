# Task Manager & Profile App — React Native

**Burhan Khan — 1091**
Mobile Application Development, UMT

Assignment 2: a React Native app with a **Sign Up** screen and a **Login** screen.
Screens are swapped by conditional rendering, with no navigation library, and the
inputs and buttons are reusable components driven entirely by props.

## Running it

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go, press `a` for an Android emulator, or `w` for the browser.

## Screenshots

Captured from this app running through Expo on a 375×812 phone viewport.

| Sign Up | Filled in | Login |
|---|---|---|
| ![Sign Up screen](screenshots/01-signup-screen.jpg) | ![Sign Up filled in](screenshots/02-signup-filled.jpg) | ![Login screen](screenshots/03-login-screen.jpg) |

The third shot is what the app shows straight after pressing **Register** — the
switch to Login happens on its own, with no navigation library involved.

## How it works

`App.js` holds the whole of the app's state with `useState`:

```js
const [users, setUsers] = useState([]);     // every registered user
const [screen, setScreen] = useState('signup');  // which screen is showing
```

**Sign up.** Pressing *Register* appends an object to the `users` array:

```js
{ fullName, email, birthDate, phone, password }
```

The array holds as many users as you register. After a successful signup the app
switches to the Login screen on its own.

**Login.** Pressing *Log In* looks for a matching object in the array:

| Result | Alert |
|---|---|
| Email and password both match | `User login successfully` |
| No match | `User not found` |

The email comparison ignores case and surrounding spaces; the password must match exactly.

## Project structure

```
App.js                      # state, and the conditional rendering between screens
theme.js                    # shared colours and spacing
components/
├── AppInput.js             # reusable labelled input
└── AppButton.js            # reusable button (primary and social variants)
screens/
├── SignUpScreen.js
└── LoginScreen.js
assignment-1-android/       # Assignment 1, kept for reference
```

## Reusable components

`AppInput` renders every text field in the app. Each difference between one field
and the next is a prop:

| Prop | What it changes |
|---|---|
| `label` | the small grey label above the box |
| `placeholder` | the greyed-out example text |
| `secureTextEntry` | hides the characters, for passwords |
| `keyboardType` | e.g. the email or phone keypad |
| `autoCapitalize` | capitalises names, leaves emails alone |
| `leftText` | content inside the box on the left, e.g. the country flag |
| `rightText`, `onPressRight` | a tappable glyph on the right, e.g. the eye toggle |

`AppButton` renders every button. `variant="primary"` is the solid blue button;
`variant="social"` is the bordered white button, with `icon`, `iconColor` and
`iconBackground` for the Google and Facebook marks.

## Meeting the restrictions

| Restriction | How it is met |
|---|---|
| No React Navigation | `App.js` renders `SignUpScreen` or `LoginScreen` from the `screen` state |
| No Redux or Context API | all state is `useState`, lifted into `App.js` |
| No external UI libraries | only core React Native components: `View`, `Text`, `TextInput`, `TouchableOpacity`, `ScrollView`, `SafeAreaView`, `KeyboardAvoidingView`, `Alert`, `StyleSheet` |

No icon library either — the calendar, eye, flag and social marks are Unicode
characters and styled `View`s.

## Notes

- Users are held in memory only, so the list empties when the app restarts. The
  assignment asks for an array of objects, not stored data.
- *Forgot Password*, *Continue with Google* and *Continue with Facebook* are
  pressable and show a message saying they are outside the scope of this assignment.

## Assignment 1

The Android Studio setup project is in [`assignment-1-android/`](assignment-1-android/),
along with its proof screenshots.
