# FIrst pro — Android Studio Setup

First Android project, built to verify that the Android Studio toolchain, Gradle build and
emulator are set up and working. The app is a single screen that renders `Hello Android!`
using Jetpack Compose.

**Burhan Khan — 1091**

## Tech stack

| | |
|---|---|
| Language | Kotlin 2.2.10 |
| UI toolkit | Jetpack Compose (Material 3, BOM 2026.02.01) |
| Build | Gradle 9.6.0, Android Gradle Plugin 9.4.1 |
| Package | `com.example.firstpro` |
| SDK | compileSdk 37, targetSdk 37, minSdk 24 |
| Java | 11 |

## Proof of setup

### App rendering

![Hello Android! rendered from MainActivity.kt](emulator-proof.png)

The `Greeting` composable from `MainActivity.kt` rendering `Hello Android!`, shown in the
Android Studio preview pane.

### Project structure

![Android Studio project structure](structure-proof.png)

The project tree in Android Studio: the `app` module, the Gradle wrapper and `settings.gradle.kts`,
`build.gradle.kts` and `gradle.properties` at the root.

## The code

`app/src/main/java/com/example/firstpro/MainActivity.kt`:

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            FIrstProTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    Greeting(
                        name = "Android",
                        modifier = Modifier.padding(innerPadding)
                    )
                }
            }
        }
    }
}

@Composable
fun Greeting(name: String, modifier: Modifier = Modifier) {
    Text(
        text = "Hello $name!",
        modifier = modifier
    )
}
```

## Running it

Open the project in Android Studio, let Gradle sync, then pick an emulator and press Run.

From the command line:

```bash
./gradlew assembleDebug          # build the debug APK
./gradlew installDebug           # install on a running emulator or device
```

On Windows, use `gradlew.bat` instead of `./gradlew`.

`local.properties` is not committed, as it holds the local SDK path. Android Studio
regenerates it on first open.

## Project layout

```
app/src/main/java/com/example/firstpro/
├── MainActivity.kt          # entry point, Compose setup
└── ui/theme/
    ├── Color.kt             # colour palette
    ├── Theme.kt             # Material 3 theme
    └── Type.kt              # typography
```
