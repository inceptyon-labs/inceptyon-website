import IthacaPage from '../components/IthacaPage'

export default {
  path: '/ithaca',
  slug: 'ithaca',
  kind: 'app',
  title: 'Ithaca: Plex app for Apple TV, iPhone and iPad',
  description:
    'Ithaca is a free Plex app for Apple TV, iPhone and iPad that plays your original files: MKV, HEVC, HDR, DTS and TrueHD. No ads and no tracking.',
  heading: 'Ithaca for Plex',
  Layout: IthacaPage,
  fonts: ['/home/fonts/anton.woff2'],
  lead:
    'A Plex app for Apple TV, iPhone and iPad. It plays the original files from your own Plex server, and shows no ads.',
  facts: [
    ['Price', 'Free. Ithaca Pro adds one feature: 7 days free, then $4.99 once (US price)'],
    ['You need', 'A Plex account and a Plex Media Server'],
    ['Works on', 'Apple TV with tvOS 26 or later, iPhone and iPad with iOS or iPadOS 18 or later'],
    ['Source code', 'Open, under AGPL-3.0'],
  ],
  questions: [
    {
      q: 'Is it a subscription?',
      a: <p>No. The 7-day trial doesn’t turn into a charge. When it ends, Describe It locks unless you buy Pro. One purchase covers iPhone, iPad and Apple TV, and Family Sharing includes it.</p>,
    },
    {
      q: 'Do I need a Plex Pass?',
      a: <p>Not to play movies and shows at home. Away from home, <a href="https://support.plex.tv/articles/requirements-for-remote-playback-of-personal-media/">Plex requires</a> a Plex Pass on your account or the server owner’s, or a Remote Watch Pass.</p>,
    },
    {
      q: 'Does it replace Plex Media Server?',
      a: <p>No. Ithaca only plays what a server has. You still add media and manage libraries in Plex. For help with setup, see <a href="/ithaca/support">Ithaca support</a>.</p>,
    },
  ],
  note: 'Ithaca is an independent app by Inceptyon Labs. It is not made or endorsed by Plex.',
};
