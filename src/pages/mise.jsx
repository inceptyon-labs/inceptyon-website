export default {
  path: '/mise',
  slug: 'mise',
  kind: 'app',
  title: 'Mise: grocery list and meal planner with store deals',
  description:
    'Mise is a free app for iPhone and Mac with grocery lists, recipes, weekly meal plans and US store deals. Share them with your household through iCloud.',
  heading: 'Mise grocery list and meal planner',
  lead: 'Mise keeps your grocery lists, recipes, weekly meal plans and local store deals in one app. It runs on iPhone and Mac, for one person or a whole household.',
  facts: [
    ['Price', 'Free'],
    ['You need', 'An Apple Account, with iCloud on for sync and sharing'],
    ['Works on', 'iPhone with iOS 17 or later, Mac with macOS 15 or later'],
    ['Store deals', 'US zip codes only'],
  ],
  sections: [
    {
      title: 'Grocery lists sorted by aisle',
      body: (
        <>
          <p>
            Mise groups each list by store section, such as Produce, Dairy, Frozen and Bakery. If an item lands in the
            wrong section, move it and Mise remembers. You can also change the order of the sections.
          </p>
          <p>
            On iPhone, the shopping view shows the list by section with large buttons. After at least two trips to a
            store, it starts to follow the order you check things off there. It doesn’t know aisle numbers.
          </p>
        </>
      ),
    },
    {
      title: 'Import recipes from websites and photos',
      body: (
        <>
          <p>
            Paste a link and Mise reads the ingredients, steps and times. On iPhone you can also share a page from
            Safari. You can correct the recipe before you save it.
          </p>
          <p>
            For a cookbook page or a recipe card, add up to five photos. Mise reads the text on your device, then sends
            that text, not the photos, to Google’s Gemini to turn it into a recipe.
          </p>
          <p>
            You can also enter ingredients you have. Mise checks your saved recipes, searches the web and suggests
            AI-written ideas.
          </p>
        </>
      ),
    },
    {
      title: 'Plan the week’s meals',
      body: (
        <p>
          Add breakfast, lunch, dinner or a snack to any day. Choose a saved recipe or type a name, and move the meal to
          another day if plans change. You can add a recipe’s ingredients to a grocery list and scale the amounts.
        </p>
      ),
    },
    {
      title: 'Weekly store deals (US only)',
      body: (
        <p>
          Enter a five-digit US zip code in Settings, then pick the stores you want to follow. Mise shows their current
          deals from Flipp, and you can add any deal to a list. It covers a fixed set of chains, including Publix, ALDI,
          Kroger, Walmart and Target. A chain appears only if it has a current flyer for your zip code.
        </p>
      ),
    },
    {
      title: 'Share with your household through iCloud',
      body: (
        <>
          <p>
            One person creates a household in Settings and sends an invite link. Each person joins with their own iCloud
            account. You choose which lists, recipes and planned meals to share, and the rest stay private.
          </p>
          <p>
            Anyone who has the link can join, so send it only to people you trust. Deleting the household turns the link
            off.
          </p>
        </>
      ),
    },
    {
      title: 'Mise on the Mac',
      body: (
        <>
          <p>
            The Mac app has the same lists, recipes, meal plans, deals and household sharing, and syncs through iCloud.
            The shopping view is only on iPhone.
          </p>
          <p>
            Get it from the Mac App Store, or install it with Homebrew:{' '}
            <code>brew install --cask inceptyon-labs/tap/mise-app</code>
          </p>
        </>
      ),
    },
    {
      title: 'What Mise stores and sends',
      body: (
        <>
          <p>
            Your lists, recipes and meal plans are stored on your devices and in iCloud. Mise also sends some data to
            other companies. The main cases are:
          </p>
          <ul>
            <li>
              Crash and error reports go to Google, through Firebase Crashlytics. Version 1.2.5 and earlier also send
              usage data, through Firebase Analytics.
            </li>
            <li>
              Names of items Mise doesn’t recognize go to Gemini, which picks a section. You can turn this off in
              Settings.
            </li>
            <li>Text from recipe photos goes to Gemini.</li>
            <li>Recipe searches go to Gemini and Brave Search.</li>
            <li>Your zip code goes to Flipp when you use deals.</li>
          </ul>
          <p>
            Read the <a href="/mise/privacy">privacy policy</a> for details.
          </p>
        </>
      ),
    },
  ],
  questions: [
    {
      q: 'Does Mise cost anything?',
      a: <p>No. Mise is free on iPhone and Mac, and it has no ads.</p>,
    },
    {
      q: 'Can I use it outside the US?',
      a: (
        <p>Yes, for lists, recipes, meal plans and sharing. Only store deals need a US zip code. The app is in English.</p>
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
  note: 'Mise is a product of Inceptyon Labs LLC.',
}
