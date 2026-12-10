import type { ExpoConfig } from 'expo/config';

// The Expo config loader can't import sibling .ts modules, so the two
// surface colors are duplicated from src/theme/palette.ts — keep in sync.
// The UI languages: one list for the native string tables here, src/i18n and
// the tests (docs/13 §4). English is the source language and has no table.
// A language with `enabled: false` is a draft: its files are in the repo and
// tested, but it is not declared to iOS or bundled. Enabling one is native
// config: bump `version` below.
const languages: string[] = (
  require('./locales/languages.json') as { languages: { code: string; enabled: boolean }[] }
).languages
  .filter((l) => l.enabled && l.code !== 'en')
  .map((l) => l.code);

const surfaceLight = '#FBFAF7'; // vellum
const surfaceDark = '#10131A'; // night lapis-black

// Bundle id decided 2026-08-26: com.rhoadsdev.meno (also the id to use for
// the Family Controls entitlement request and its extension targets).
//
// APP_VARIANT=review builds a second, independently identified copy of the
// app ("Meno Review", com.rhoadsdev.meno.review) that installs beside the
// real one with its own sandbox, app group, URL scheme and Screen Time
// authorization. Use it to demo the first-launch experience (App Review
// videos) without wiping real memorization data:
//   APP_VARIANT=review npx expo prebuild -p ios --clean
// The Xcode project name stays "Meno"; only the display name changes.
const variant = process.env.APP_VARIANT === 'review' ? 'review' : null;
const bundleId = variant ? `com.rhoadsdev.meno.${variant}` : 'com.rhoadsdev.meno';
const appGroup = `group.${bundleId}`;

// Over-the-air updates (EAS Update). Values from `eas update:configure`.
// The runtime version is the app version: an update reaches only binaries
// built at the same `version`, so bump `version` whenever native code or
// native config changes (docs/ship/ota-updates.md). `npm run ota` refuses to
// publish onto a binary whose native fingerprint differs.
//
// MENO_UPDATE_PRIORITY=critical is set by `npm run ota -- --critical` at
// publish time. It travels in the update's manifest, so the running app can
// read it before applying the update and offer an immediate restart
// (src/services/updates). Builds are always 'normal'.
const updatePriority = process.env.MENO_UPDATE_PRIORITY === 'critical' ? 'critical' : 'normal';

// EAS Build sets each build's channel from eas.json. A local build has none,
// so it never receives updates, unless MENO_UPDATES_CHANNEL names one at
// prebuild time. That is how an update is rehearsed on the simulator against
// the ota-qa channel, which no shipped build listens to (docs/ship/ota-updates.md).
const updatesChannel = process.env.MENO_UPDATES_CHANNEL;

const config: ExpoConfig = {
  name: 'Meno',
  slug: 'meno',
  version: '1.10.0',
  runtimeVersion: { policy: 'appVersion' },
  updates: {
    url: 'https://u.expo.dev/6473c486-4b56-4c2c-9365-2ca7eeef6729',
    ...(updatesChannel ? { requestHeaders: { 'expo-channel-name': updatesChannel } } : {}),
  },
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  // 'device-activity' is the hardcoded scheme the ShieldAction extension's
  // "openApp" action opens (react-native-device-activity Shared.swift) —
  // it must resolve to this app for "Recite to unlock" to work.
  scheme: variant ? [`meno-${variant}`] : ['meno', 'device-activity'],
  userInterfaceStyle: 'automatic',
  // Native strings (permission prompts, home-screen name) per language;
  // UI copy lives in src/i18n. A language listed here also shows up in
  // iOS Settings → Meno → Language. From locales/languages.json.
  locales: Object.fromEntries(languages.map((code) => [code, `./locales/${code}.json`])),
  ios: {
    bundleIdentifier: bundleId,
    appleTeamId: 'Z8825H46UN',
    supportsTablet: false,
    infoPlist: {
      // Variant builds get a distinguishable home-screen name so the real
      // Meno can't be deleted by mistake.
      ...(variant ? { CFBundleDisplayName: 'Meno Review' } : {}),
      // Standard HTTPS only — export-compliance exempt (skips the ASC
      // encryption questionnaire on every build).
      ITSAppUsesNonExemptEncryption: false,
      // English is the source language; Spanish ships from locales/.
      CFBundleDevelopmentRegion: 'en',
      CFBundleLocalizations: ['en', ...languages],
      // ITMS-90683: a bundled image framework references the Photos APIs,
      // so Apple requires the read string even though Meno never reads
      // photos. The add string is real since 1.7: "Save Image" on a Year in
      // the Word share (docs/10 §1) shows it. Keep them honest.
      NSPhotoLibraryUsageDescription:
        'Meno does not access your photo library. This notice is required by a bundled image framework.',
      NSPhotoLibraryAddUsageDescription:
        'Meno saves an image to your photo library only when you choose Save Image while sharing.',
    },
    // App-level privacy manifest (ship checklist, docs/08): no tracking, no
    // data collection; UserDefaults use (app group) declared with CA92.1.
    privacyManifests: {
      NSPrivacyTracking: false,
      NSPrivacyTrackingDomains: [],
      NSPrivacyCollectedDataTypes: [],
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryUserDefaults',
          NSPrivacyAccessedAPITypeReasons: ['CA92.1'],
        },
      ],
    },
    // Universal links for challenge links (docs/10 §10.1; the site serves
    // /.well-known/apple-app-site-association). Store builds only: the
    // associated-domains entitlement blocks local dev signing (the wildcard
    // team profile lacks the capability), and EAS turns the capability on
    // for the App ID when it builds. Dev builds keep the meno:// links.
    ...(process.env.EAS_BUILD === 'true' && !variant
      ? { associatedDomains: ['applinks:meno-scripture.org'] }
      : {}),
  },
  android: {
    package: bundleId,
    adaptiveIcon: {
      backgroundColor: surfaceLight,
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
    // Added by libraries or the dev template, never used by Meno; Play asks
    // apps to justify each one, so they stay out of the manifest.
    blockedPermissions: [
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
    ],
  },
  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    // Fixes the TestFlight dyld crash: guarantees ExpoModulesJSI.framework
    // is embedded when CocoaPods' fresh-checkout classification misses it.
    './plugins/withEmbedJsiFramework',
    './plugins/withExtensionAppIcon',
    // Siri / Shortcuts "Look Up a Verse" (native/siri, services/siri).
    './plugins/withSiriIntents',
    'expo-router',
    'expo-sqlite',
    // SDK 57 asks for these to be listed explicitly (expo install --fix).
    'expo-font',
    'expo-image',
    'expo-status-bar',
    'expo-web-browser',
    [
      'expo-speech-recognition',
      {
        microphonePermission:
          'Meno uses the microphone so you can recite verses aloud. Audio is processed on this device and never leaves your phone.',
        speechRecognitionPermission:
          'Meno transcribes your recitation on this device to check it against the verse. Nothing is sent to a server.',
      },
    ],
    [
      'expo-notifications',
      {
        // Android small icon (white alpha mask) + accent; iOS notifications
        // always use the app icon — nothing to configure there.
        icon: './assets/images/notification-icon.png',
        color: '#2244AA',
      },
    ],
    [
      'react-native-device-activity',
      {
        appleTeamId: 'Z8825H46UN',
        appGroup,
        // Our targets/ folder carries local edits (extension icons) — don't
        // let prebuild overwrite it from the package's bundled copies.
        copyToTargetFolder: false,
      },
    ],
    // Translations of the widget gallery + Edit Widget sheet strings below
    // (locales/widget/<lang>.json). Must stay above expo-widgets.
    ['./plugins/withWidgetLocalizations', { languages }],
    [
      'expo-widgets',
      {
        bundleIdentifier: `${bundleId}.widgets`,
        groupIdentifier: appGroup,
        widgets: [
          {
            name: 'MenoWidget',
            displayName: 'Meno',
            description:
              'Your current verse — dissolving as you learn it. Edit the widget to choose how much it reveals.',
            ios: {
              supportedFamilies: [
                'systemSmall',
                'systemMedium',
                'systemLarge',
                'accessoryCircular',
                'accessoryRectangular',
                'accessoryInline',
              ],
              // Generates a WidgetConfigurationIntent so each placed widget
              // gets an iOS "Edit Widget" sheet (docs/05 §1). Values must stay
              // in sync with WidgetPracticeMode in services/widgets/modes —
              // they become Swift enum cases and reach the layout as
              // environment.configuration.mode. Every user-facing string here
              // is also a key in locales/widget/es.json — change both together.
              configuration: {
                title: 'Practice',
                description: 'Choose how much of the verse this widget reveals.',
                parameters: {
                  mode: {
                    title: 'Show verse as',
                    type: 'enum',
                    default: 'auto',
                    values: [
                      { name: 'Match my progress', value: 'auto' },
                      { name: 'Full text', value: 'full' },
                      { name: 'Blanks — a quarter', value: 'blanks25' },
                      { name: 'Blanks — half', value: 'blanks50' },
                      { name: 'Blanks — three quarters', value: 'blanks75' },
                      { name: 'First letters only', value: 'firstLetters' },
                      { name: 'Reference only', value: 'reference' },
                    ],
                  },
                },
              },
            },
          },
        ],
      },
    ],
    [
      'expo-splash-screen',
      {
        backgroundColor: surfaceLight,
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
        dark: { backgroundColor: surfaceDark },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    eas: {
      projectId: '6473c486-4b56-4c2c-9365-2ca7eeef6729',
    },
    updatePriority,
  },
  owner: 'rhoadsjustin',
};

export default config;
