export default {
  path: '/ephemeris',
  slug: 'ephemeris',
  kind: 'app',
  title: 'Ephemeris: six new puzzles every night',
  description:
    'Ephemeris is a free daily puzzle game for iPhone. Six new puzzles arrive at midnight, the same six for everyone. No account, no ads, and it works offline.',
  heading: 'Ephemeris daily puzzles',
  lead: 'Ephemeris is a free puzzle game for iPhone. It has six new puzzles every night, and everyone gets the same six.',
  facts: [
    ['Price', 'Free, with no ads'],
    ['You need', 'No account and no connection'],
    ['Works on', 'iPhone with iOS 17 or later'],
    ['New puzzles', 'Midnight, your local time'],
  ],
  sections: [
    {
      title: 'The six puzzles',
      body: (
        <>
          <p>There are three word puzzles, a number puzzle, a mirror puzzle and an ordering puzzle:</p>
          <ul>
            <li>
              <strong>Signal.</strong> A quote in code. Every letter has been swapped for another, and you work out which
              is which.
            </li>
            <li>
              <strong>Relay.</strong> A chain of six words. Each word starts with the last two letters of the one before.
              You get the first word, and a clue for each of the others.
            </li>
            <li>
              <strong>Slingshot.</strong> Six numbers and a target. Add, subtract, multiply and divide to reach the target
              exactly. You don’t have to use every number.
            </li>
            <li>
              <strong>Prism.</strong> A beam of light on a grid. Place mirrors so that the beam crosses every star.
            </li>
            <li>
              <strong>Static.</strong> A real headline from this date in history, with words missing. Type the missing
              words.
            </li>
            <li>
              <strong>Epoch.</strong> Five things to put in order, usually by the year they happened.
            </li>
          </ul>
          <p>
            Each puzzle scores zero to three stars, so a full night is 18. Wrong guesses, hints and restarts cost stars,
            depending on the puzzle.
          </p>
        </>
      ),
    },
    {
      title: 'When new puzzles arrive',
      body: (
        <>
          <p>
            New puzzles arrive at midnight where you are. Everyone gets the same six for the same date, so you can compare
            scores with someone in another time zone.
          </p>
          <p>
            Mondays and Tuesdays are the easiest nights, and Fridays and Saturdays are the hardest. Static is the
            exception: its difficulty doesn’t follow the week. When you share a night, the card shows your stars and not
            the answers.
          </p>
        </>
      ),
    },
    {
      title: 'If you miss a night',
      body: (
        <>
          <p>
            You can’t go back and play a night you missed. You can open any night you did play and see how you scored.
          </p>
          <p>
            One puzzle is enough to keep your streak going. For each week your streak runs, you earn a token, and you can
            hold two. If you miss one night, a token is used and the streak continues. If you have no token, or you miss
            two nights in a row, the streak starts again.
          </p>
        </>
      ),
    },
    {
      title: 'The constellation',
      body: (
        <>
          <p>
            Each puzzle is one star in that night’s constellation. A star lights up when you score, and more stars make it
            brighter. Each night you play also adds a star to a chart for the month.
          </p>
          <p>
            The app estimates your sky from your time zone. If you allow it to use your approximate location, it picks a
            constellation that is above you that evening. The calculation runs on your iPhone, and your location isn’t
            sent anywhere.
          </p>
        </>
      ),
    },
    {
      title: 'What it costs',
      body: (
        <p>
          Nothing. All six puzzles are free every night. A one-time Pro purchase with extras may come later, but the six
          nightly puzzles will stay free.
        </p>
      ),
    },
  ],
  questions: [
    {
      q: 'Do I need an account?',
      a: (
        <p>
          No. Your results are stored on your iPhone and are not sent to us. If you delete the app, they are deleted too.
          The <a href="/ephemeris/privacy">privacy policy</a> has the details.
        </p>
      ),
    },
    {
      q: 'Does it work offline?',
      a: <p>Yes. The puzzles are made on your iPhone, so you can play without a connection.</p>,
    },
    {
      q: 'Does it work with larger text and VoiceOver?',
      a: (
        <p>
          Yes. It supports the largest accessibility text sizes and VoiceOver. If something is hard to read or reach,
          tell us through the <a href="/ephemeris/support">support page</a>.
        </p>
      ),
    },
    {
      q: 'What does the name mean?',
      a: <p>An ephemeris is a table that lists where things are in the sky on each day.</p>,
    },
  ],
  note: 'Ephemeris is made by Inceptyon Labs LLC in Tampa, Florida.',
}
