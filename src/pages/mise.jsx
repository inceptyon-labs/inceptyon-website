import MisePage from '../components/MisePage'

export default {
  path: '/mise',
  slug: 'mise',
  kind: 'app',
  title: 'Mise: grocery list and meal planner with store deals',
  description:
    'Mise is a free app for iPhone and Mac with grocery lists, recipes, weekly meal plans and US store deals. Share them with your household through iCloud.',
  heading: 'Mise grocery list and meal planner',
  Layout: MisePage,
  fonts: ['/home/fonts/figtree.woff2'],
  lead: 'Grocery lists, recipes, meal plans and store deals in one app for iPhone and Mac.',
  facts: [
    ['Price', 'Free'],
    ['You need', 'An Apple Account, with iCloud on for sync and sharing'],
    ['Works on', 'iPhone with iOS 17 or later, Mac with macOS 15 or later'],
    ['Store deals', 'US zip codes only'],
  ],
  sends: [
    ['Items Mise doesn’t recognize', 'Their names go to Google’s Gemini, which picks a section. You can turn this off in Settings.'],
    ['Recipe photos', 'Mise reads the text on your device. The text goes to Gemini, the photo doesn’t.'],
    ['Recipe search', 'What you type goes to Gemini and Brave Search.'],
    ['Deals', 'Your zip code goes to Flipp.'],
    ['Store locations', 'When you look for a store, its name and your approximate location or zip code go to Apple Maps. Mise checks which store you’re in on your iPhone.'],
    ['Crash and error reports', 'They go to Google, through Firebase Crashlytics. Version 1.2.5 and earlier also send usage data, through Firebase Analytics.'],
  ],
  questions: [
    {
      q: 'Does Mise cost anything?',
      a: <p>No. Mise is free on iPhone and Mac, and it has no ads.</p>,
    },
    {
      q: 'What does Mise use AI for?',
      a: (
        <p>
          Three things. It picks the section for groceries Mise doesn’t know, turns the text of a photographed recipe into
          ingredients and steps, and suggests ideas in What Can I Make? Mise uses Google’s Gemini. You can turn off the
          sorting in Settings, under Smart categorization.
        </p>
      ),
    },
    {
      q: 'Does Mise need my location?',
      a: (
        <p>
          No. Without it, you choose the store yourself when you start shopping. If you allow it, Mise checks whether you’re
          at one of the stores you saved. It checks in the background only if you turn on arrival alerts.
        </p>
      ),
    },
    {
      q: 'Can I use it outside the US?',
      a: (
        <p>Yes, for lists, recipes, meal plans and sharing. Store deals, store detection and learning a store’s order work only
          with the US chains in Mise. The app is in English.</p>
      ),
    },
    {
      q: 'Does it work offline?',
      a: (
        <p>
          Yes, for lists, saved recipes and meal plans. Sync, sharing, deals, recipe search and importing need a
          connection.
        </p>
      ),
    },
    {
      q: 'Where do I get help?',
      a: (
        <p>
          The <a href="/mise/support">support page</a> covers setup, sync problems and recipes that don’t import
          correctly.
        </p>
      ),
    },
  ],
}
