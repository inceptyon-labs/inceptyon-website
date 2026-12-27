export default {
  path: '/ithaca',
  slug: 'ithaca',
  kind: 'app',
  title: 'Ithaca: Plex app for Apple TV, iPhone and iPad',
  description:
    'Ithaca is a free Plex app for Apple TV, iPhone and iPad that plays your original files: MKV, HEVC, HDR, DTS and TrueHD. No ads and no tracking.',
  heading: 'Ithaca for Plex',
  lead:
    'Ithaca is a Plex app for Apple TV, iPhone and iPad. It plays the original files from your own Plex server, or from one shared with you, and shows no ads.',
  facts: [
    ['Price', 'Free. Ithaca Pro adds one feature: 7 days free, then $4.99 once (US price)'],
    ['You need', 'A Plex account and a Plex Media Server'],
    ['Works on', 'Apple TV with tvOS 26 or later, iPhone and iPad with iOS or iPadOS 18 or later'],
    ['Source code', 'Open, under AGPL-3.0'],
  ],
  sections: [
    {
      title: 'What plays without converting the video',
      body: (
        <>
          <ul>
            <li>MKV and MP4 files with H.264 or HEVC video.</li>
            <li>HDR10, HDR10+ and HLG, on a screen that supports them. For HDR10+, Apple TV must be a 4K model, 3rd generation or later.</li>
            <li>Dolby Digital, DTS and TrueHD audio.</li>
            <li>Dolby Atmos in a Dolby Digital Plus track. In an MKV, version 1.0.4 loses Atmos and HDR if that track has 8 channels. TrueHD plays as surround, without Atmos.</li>
          </ul>
          <p>Apple’s player can show HDR and Atmos, but it can’t open an MKV. For those files, Plex repackages the MKV while it plays and leaves the video as it is. If an HDR file has DTS or TrueHD audio, Plex also converts the audio, normally to lossless FLAC.</p>
          <p>Dolby Vision depends on the file’s profile and on your server. See <a href="/ithaca/dolby-vision-apple-tv">which Dolby Vision files play on Apple TV</a>.</p>
        </>
      ),
    },
    {
      title: 'What falls back to the server',
      body: (
        <>
          <p>In these cases Plex streams the video to Ithaca, and usually converts it:</p>
          <ul>
            <li>VP9 or AV1 video above 1440p, on devices too slow to decode it.</li>
            <li>Dolby Vision profile 5, if the server can’t repackage it.</li>
            <li>A file that fails to play directly.</li>
          </ul>
          <p>You can also pick a lower quality in the player. It applies only to what you’re watching.</p>
        </>
      ),
    },
    {
      title: 'Several servers',
      body: (
        <p>Home and search combine all your connected servers, and a title Ithaca recognizes on two of them appears once. If one server fails to start it, Ithaca tries the other. Each server’s libraries stay separate in the library list. Live TV comes from one server, the first in your order.</p>
      ),
    },
    {
      title: 'Subtitles',
      body: (
        <p>Ithaca shows SRT, ASS and PGS subtitles, and can ask Plex to find and download missing ones. In version 1.0.4, turning on ASS or VobSub subtitles makes an HDR file play in standard range. SRT, and PGS in an MKV, normally keep HDR.</p>
      ),
    },
    {
      title: 'Downloads',
      body: (
        <p>On iPhone and iPad you can download movies, episodes, seasons or whole shows. What you watch offline syncs to Plex later. A downloaded HDR file in an MKV plays in standard range. Apple TV has no downloads.</p>
      ),
    },
    {
      title: 'Requests with Seerr',
      body: (
        <p>If you run <a href="https://docs.seerr.dev">Seerr</a>, Overseerr or Jellyseerr, search also shows titles you don’t have, and you can request them. iPhone and iPad can notify you when one arrives.</p>
      ),
    },
    {
      title: 'What Ithaca Pro unlocks',
      body: (
        <p>Pro unlocks Describe It, and nothing else is locked. Type something like “something funny from the 90s” and Ithaca picks from your library. With Seerr connected, it also suggests titles to request.</p>
      ),
    },
    {
      title: 'Privacy and source code',
      body: (
        <p>Ithaca sends us nothing: no analytics, no account and no tracking. It talks to Plex and to the servers you connect. The details are in the <a href="/ithaca/privacy">privacy policy</a>, and the code is on <a href="https://github.com/inceptyon-labs/ithaca">GitHub</a>.</p>
      ),
    },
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
