import SirenPage from '../components/SirenPage'

export default {
  path: '/siren',
  slug: 'siren',
  kind: 'app',
  title: 'Siren: Audiobookshelf app for iPhone, iPad and Apple Watch',
  description:
    'Siren plays and downloads audiobooks from your own Audiobookshelf server on iPhone, iPad and Apple Watch, with CarPlay. Listening is free.',
  heading: 'Siren for Audiobookshelf',
  Layout: SirenPage,
  fonts: ['/home/fonts/source-serif.woff2'],
  lead: 'An audiobook player for iPhone, iPad and Apple Watch. It plays the books on your own Audiobookshelf server.',
  facts: [
    ['You need', 'An Audiobookshelf server and an account on it'],
    ['Works on', 'iOS and iPadOS 17 or later, watchOS 10 or later'],
    ['Source code', 'On GitHub. The files from an earlier open-source app are under MPL-2.0, and our own code is under AGPL-3.0. Neither covers the Siren name, icon or logo.'],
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
          No. Siren sends nothing to us. It contacts your server, Audible’s catalog, Apple Books’ charts when you open
          Popular Audiobooks, and any optional servers you connect. The <a href="/siren/privacy">privacy policy</a> has the full list.
        </p>
      ),
    },
  ],
  note: 'Siren is an independent app by Inceptyon Labs and is not made or endorsed by the Audiobookshelf project. The screens show public-domain books from LibriVox with our own cover art, and sample listening stats, requests, picks and a recap.',
}
