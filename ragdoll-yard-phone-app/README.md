# Ragdoll Yard - native phone app (Capacitor)

Wraps the game in a real Android / iOS app (its own WebView, no Chrome or Safari needed).

    npm install                 # also copies three.js / cannon.js into www/vendor
    npx cap add android         # Android (needs Android Studio): then
    npx cap sync android
    npx cap open android        #   -> Build > Build APK(s), or press Run with your phone plugged in

    npx cap add ios             # iPhone (needs a Mac with Xcode)
    npx cap sync ios
    npx cap open ios            #   -> choose your device and press Run

After `npm install` the game needs no internet.

## Build the APK with no Android Studio (GitHub does it for you)
1. Make a free GitHub account, create a new repository, and upload everything in this folder (including the hidden `.github` folder).
2. Open the repository's Actions tab. The "Build Android APK" job runs by itself (or press Run workflow).
3. When it finishes (a few minutes), open the run and download the `ragdoll-yard-apk` file at the bottom, unzip it, and you have `app-debug.apk`.
4. Copy it to your phone and tap it in Files to install.
