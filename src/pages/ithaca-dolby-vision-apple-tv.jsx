export default {
  path: '/ithaca/dolby-vision-apple-tv',
  slug: 'ithaca',
  kind: 'guide',
  updated: '2026-12-27',
  title: 'Dolby Vision from Plex on Apple TV: which profiles play',
  description:
    'Which Dolby Vision profiles (5, 7, 8.1, 8.4) Apple TV 4K supports, what Ithaca does with each file from a Plex server, and how to check a file.',
  heading: 'Which Dolby Vision files from Plex play on Apple TV',
  lead:
    'It depends on the file’s Dolby Vision profile. Apple lists profile 5 for every Apple TV 4K and profile 8.1 for the newest one. It does not list profile 7, the Ultra HD Blu-ray kind. This guide covers Ithaca 1.0.5 with Plex Media Server 1.43.6.',
  sections: [
    {
      title: 'The four profiles',
      body: (
        <>
          <table>
            <thead>
              <tr>
                <th scope="col">Profile</th>
                <th scope="col">What it is</th>
                <th scope="col">Apple TV 4K</th>
                <th scope="col">Ithaca 1.0.5</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">5</th>
                <td>One video layer, with no HDR10 version inside</td>
                <td>Listed by Apple for all four generations</td>
                <td>Sent to Apple’s player labeled as Dolby Vision. Not yet confirmed on a TV</td>
              </tr>
              <tr>
                <th scope="row">7</th>
                <td>An HDR layer plus a second enhancement layer, made for Ultra HD Blu-ray</td>
                <td>Not listed by Apple</td>
                <td>Converted to 8.1 while it plays. Not yet confirmed on a TV</td>
              </tr>
              <tr>
                <th scope="row">8.1</th>
                <td>One layer that also works as HDR10</td>
                <td>Listed for the 4th generation. Unclear for older ones</td>
                <td>Sent to Apple’s player labeled as Dolby Vision. Not yet confirmed on a TV</td>
              </tr>
              <tr>
                <th scope="row">8.4</th>
                <td>One layer that also works as HLG. iPhones record in it</td>
                <td>Not on Apple’s spec pages</td>
                <td>Sent to Apple’s player labeled as Dolby Vision. Not yet confirmed on a TV</td>
              </tr>
            </tbody>
          </table>
          <p>The profile descriptions come from <a href="https://ott.dolby.com/OnDelKits/Dolby_Vision_Online_Delivery_Kit/v1/Documentation/Specs/Visio_Profiles/help_files/topics/c_dovi_profiles_public.html">Dolby’s specification</a>, and the iPhone format from <a href="https://developer.apple.com/av-foundation/Incorporating-HDR-video-with-Dolby-Vision-into-your-apps.pdf">Apple’s developer guide</a>.</p>
        </>
      ),
    },
    {
      title: 'What Apple says',
      body: (
        <>
          <p>Apple’s documents do not fully agree with each other:</p>
          <ul>
            <li>The <a href="https://www.apple.com/apple-tv-4k/specs/">4th generation specs</a> list “Profile 8.1 and 5”. The pages for the <a href="https://support.apple.com/en-us/111929">1st</a>, <a href="https://support.apple.com/en-us/111922">2nd</a> and <a href="https://support.apple.com/en-us/111839">3rd</a> generation list only profile 5.</li>
            <li>Apple’s <a href="https://developer.apple.com/streaming/Whats-new-HLS.pdf">June 2026 streaming notes</a> say tvOS already supported 8.1. They don’t say on which models.</li>
            <li>Apple’s <a href="https://developer.apple.com/documentation/http-live-streaming/hls-authoring-specification-for-apple-devices">streaming specification</a> says Dolby Vision video must be profile 5. The same document then shows how to label 8.1 and 8.4.</li>
          </ul>
          <p>We found no Apple document that says an Apple TV decodes profile 7.</p>
        </>
      ),
    },
    {
      title: 'How profile 7 plays',
      body: (
        <>
          <p>Ithaca drops the second layer and rewrites the Dolby Vision data as 8.1 while you watch. Any extra picture detail in the second layer is lost. The setting is called “Dolby Vision 7 → 8.1”, and it is on unless you turn it off.</p>
          <p>We played a profile 7 file this way from Plex Media Server 1.43.6 on an iPhone 18 Pro Max. We have not yet confirmed that a TV shows it as Dolby Vision from an Apple TV. If the conversion fails, or you turn it off, Ithaca plays the file’s HDR10 layer.</p>
          <p>Version 1.0.4 could not do this with Plex Media Server 1.43.6, and played these files as HDR10.</p>
        </>
      ),
    },
    {
      title: 'Why 5, 8.1 and 8.4 are not certain',
      body: (
        <>
          <p>Plex copies the video without re-encoding it, and Ithaca adds a Dolby Vision label to the video’s header. A second label belongs in the playlist. With Plex Media Server 1.43.6, Ithaca can’t add that one, because the server leaves the video format out of the playlist. We don’t yet know if a TV shows Dolby Vision without it.</p>
          <p>If it doesn’t, 8.1 still contains an HDR10 picture and 8.4 an HLG picture. Profile 5 contains neither.</p>
        </>
      ),
    },
    {
      title: 'Other things that turn off Dolby Vision',
      body: (
        <ul>
          <li><strong>Subtitles.</strong> With VobSub subtitles on, a profile 7 or 8 file in an MKV plays in standard range. SRT, and PGS in an MKV, normally don’t cause this. ASS subtitles don’t either from version 1.0.5, but they lose their fonts, colors and positions.</li>
          <li><strong>An older version of Ithaca.</strong> Up to 1.0.4, ASS subtitles or an 8-channel Dolby Digital Plus track made these files play in standard range.</li>
          <li><strong>Converted video.</strong> If the server can’t repackage a profile 5 file, or the TV has no HDR, Ithaca asks Plex to convert it, and the result is not Dolby Vision. Plex’s <a href="https://support.plex.tv/articles/hdr-to-sdr-tone-mapping/">article on converting HDR</a> describes formats compatible with HDR10. Profile 5 isn’t, so we can’t say how it will look.</li>
          <li><strong>The TV connection.</strong> The TV, its HDMI input, the cable and any receiver must all support Dolby Vision. <a href="https://support.apple.com/en-us/102339">Apple’s guide</a> lists what to check.</li>
        </ul>
      ),
    },
    {
      title: 'How to check a file’s profile',
      body: (
        <>
          <ol>
            <li>Open the movie or episode in Plex’s web app and choose <strong>Get Info</strong>.</li>
            <li>Click the <strong>XML</strong> link at the bottom of the window. <a href="https://support.plex.tv/articles/201998867-investigate-media-information-and-formats/">Plex’s article</a> shows where it is.</li>
            <li>Search the page for <code>DOVIProfile</code>. The number is the profile: 5, 7 or 8.</li>
            <li>If it is 8, find <code>DOVIBLCompatID</code>. A 1 means 8.1 and a 4 means 8.4.</li>
          </ol>
          <p>If <code>DOVIProfile</code> isn’t there, Plex didn’t report Dolby Vision in that file. Plex’s article doesn’t explain these two names. They are the fields Ithaca reads.</p>
        </>
      ),
    },
    {
      title: 'How to check what is playing',
      body: (
        <>
          <ol>
            <li>On the Apple TV, open Settings, Video and Audio, <a href="https://support.apple.com/en-us/102277">Match Content</a>, and turn on Match Dynamic Range.</li>
            <li>Play the file in Ithaca. Open <strong>Info</strong> in the player, then <strong>More…</strong></li>
            <li>Read <strong>Display Mode</strong>. “HDR10 (Dolby Vision base layer)” means you are not getting Dolby Vision. “SDR (VLCKit output)” means standard range.</li>
            <li>If it names Dolby Vision, look at your TV’s own signal information. Ithaca’s line shows what it asked for, not what the TV received.</li>
          </ol>
          <p>If Match Dynamic Range is off and the Apple TV’s format is set to Dolby Vision, the TV can report Dolby Vision for everything. In that case it tells you nothing about the file.</p>
          <p>For other problems, see <a href="/ithaca/support">Ithaca support</a>. More about the app is on the <a href="/ithaca">Ithaca page</a>.</p>
        </>
      ),
    },
  ],
  note: 'Ithaca is an independent app by Inceptyon Labs. It is not made or endorsed by Plex.',
};
