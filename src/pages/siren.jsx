export default {
  path: '/siren',
  slug: 'siren',
  kind: 'app',
  title: 'Siren: Audiobookshelf app for iPhone, iPad and Apple Watch',
  description:
    'Siren plays and downloads audiobooks from your own Audiobookshelf server on iPhone, iPad and Apple Watch, with CarPlay. Listening is free.',
  heading: 'Siren for Audiobookshelf',
  lead: 'Siren is an audiobook player for iPhone, iPad and Apple Watch. It streams and downloads books from your own Audiobookshelf server, and it is made for a household that shares one.',
  facts: [
    ['Price', 'Free. Siren Pro is $9.99 once (US price)'],
    ['You need', 'An Audiobookshelf server and an account on it'],
    ['Works on', 'iOS and iPadOS 17 or later, watchOS 10 or later'],
    ['Source code', 'On GitHub, under MPL-2.0 and AGPL-3.0'],
  ],
  sections: [
    {
      title: 'Share one server with your household',
      body: (
        <>
          <p>
            Everyone signs in with their own Audiobookshelf account, so progress and bookmarks stay separate. Siren Pro
            adds five features for the household:
          </p>
          <ul>
            <li>
              <strong>Send a book.</strong> Put a book on someone else’s Siren home screen, then see when they start and
              finish it. You need an admin account to send. The person you send it to doesn’t need Pro.
            </li>
            <li>
              <strong>Profiles.</strong> Keep several people’s sign-ins on one device. A profile can ask for Face ID, and
              leaving a kids profile needs Face ID or the passcode.
            </li>
            <li>
              <strong>Book requests.</strong> Request a book you don’t have through your own ReadMeABook server, and see
              when it arrives.
            </li>
            <li>
              <strong>Recommendations.</strong> See books similar to ones you liked, highly rated books you haven’t
              started, and upcoming books in your series. For AI picks from your library, connect{' '}
              <a href="https://github.com/inceptyon-labs/athena">Athena</a>, an optional server you run yourself.
            </li>
            <li>
              <strong>Server admin.</strong> With an admin account, see who is listening, manage users, scan libraries,
              run backups, fix chapter names, or make a QR code that signs someone in.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: 'What is free, and what Siren Pro unlocks',
      body: (
        <>
          <p>Playing, downloads, sync, CarPlay and the Apple Watch app are free. There are no ads.</p>
          <p>
            Siren Pro unlocks the five features above. It is one purchase of $9.99 (US price), not a subscription, and
            it covers your Family Sharing group.
          </p>
        </>
      ),
    },
    {
      title: 'Download books and listen offline',
      body: (
        <>
          <p>
            Download a book to your iPhone or iPad and it plays without the server. Your Audiobookshelf account needs
            permission to download.
          </p>
          <p>
            Progress and bookmarks sync with the server, so the web player and your other devices open the book at the
            same place. The player has speed control, a sleep timer and an equalizer. It can also shorten long pauses in
            downloaded books.
          </p>
        </>
      ),
    },
    {
      title: 'Apple Watch and CarPlay',
      body: (
        <>
          <p>
            The Apple Watch app plays books on the watch, or controls what is playing on your iPhone. Download a book to
            the watch to listen without your phone.
          </p>
          <p>
            CarPlay shows your home screen, your library and your downloaded books. In a car without CarPlay, car mode
            puts large buttons on the iPhone screen. It can open by itself when the car’s Bluetooth connects.
          </p>
        </>
      ),
    },
    {
      title: 'Ways to sign in',
      body: (
        <>
          <p>
            You can sign in with a username and password, with single sign-on (OpenID Connect), or with an Audiobookshelf
            API key. Single sign-on needs one setting on the server, which is on the{' '}
            <a href="/siren/support">support page</a>.
          </p>
          <p>If your server’s proxy expects extra HTTP headers, you can add them in Siren.</p>
        </>
      ),
    },
    {
      title: 'Open source',
      body: (
        <p>
          The code is on <a href="https://github.com/inceptyon-labs/siren">GitHub</a>. The files Siren
          inherited from an earlier open-source app are under MPL-2.0, and its own code is under AGPL-3.0. Neither license covers the Siren name, icon or logo.
        </p>
      ),
    },
  ],
  questions: [
    {
      q: 'Can I use Siren without an Audiobookshelf server?',
      a: (
        <p>
          No. You need an <a href="https://www.audiobookshelf.org">Audiobookshelf</a> server with your audiobooks, either
          yours or one that someone in your household runs.
        </p>
      ),
    },
    {
      q: 'Does it work away from home?',
      a: (
        <p>
          Yes, if your server has an address you can reach from outside, or you use a VPN back to it. Downloaded books
          play either way.
        </p>
      ),
    },
    {
      q: 'Can anyone in the house send a book?',
      a: (
        <p>
          No, only people with an admin account on the server. Audiobookshelf lets only admins see the list of users.
        </p>
      ),
    },
    {
      q: 'Does Inceptyon Labs see what I listen to?',
      a: (
        <p>
          No. Siren sends nothing to us. It contacts your server, Audible’s catalog, and any optional servers you
          connect. The <a href="/siren/privacy">privacy policy</a> has the full list.
        </p>
      ),
    },
  ],
  note: 'Siren is an independent app by Inceptyon Labs and is not made or endorsed by the Audiobookshelf project.',
}
