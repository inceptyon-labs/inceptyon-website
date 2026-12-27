export default {
  path: '/argo',
  slug: 'argo',
  kind: 'app',
  title: 'Argo: iPhone and iPad app for Frigate NVR',
  description:
    'Argo is an iPhone and iPad app for Frigate NVR: live cameras, alerts with a picture, two-way talk and recordings. Free for 7 days, then one purchase.',
  heading: 'Argo for Frigate',
  lead:
    'Argo is an iPhone and iPad app for Frigate, the open-source camera recorder you run at home. It shows your cameras, sends alerts with a picture, and plays back what was recorded.',
  facts: [
    ['Price', 'Free for 7 days with your own Frigate, then $2.99 once (US price)'],
    ['You need', 'A Frigate server your device can reach, and a Frigate login'],
    ['Works on', 'iPhone and iPad with iOS or iPadOS 18 or later'],
    ['Tested with', 'Frigate 0.18'],
  ],
  sections: [
    {
      title: 'What Argo does',
      body: (
        <>
          <ul>
            <li>Shows every camera on one screen, with a line about what is happening now, such as “Someone at the front door”.</li>
            <li>Plays live video with sound. Pinch to zoom, or swipe to the next camera.</li>
            <li>Lists alerts and detections by camera, object and day. Play the new ones in a row, and save or share a clip.</li>
            <li>Goes back through a camera’s recordings when you drag the timeline.</li>
          </ul>
          <p>Argo does not change Frigate’s setup. You still add cameras, zones and users in Frigate’s own web page.</p>
        </>
      ),
    },
    {
      title: 'What you need',
      body: (
        <p>You need a Frigate server and a Frigate login. On your home Wi-Fi, Argo can find the server for you, or you can type its address. Argo connects over https, on Frigate’s login port, 8971.</p>
      ),
    },
    {
      title: 'Notifications',
      body: (
        <>
          <p>Each Frigate alert arrives with Frigate’s text and a picture from the camera. You need no MQTT broker and no extra software on your server. Turn on notifications in Frigate and in Argo, then restart Frigate once.</p>
          <p>Hold down an alert to watch that camera live. You can also keep alerts quiet by camera, by object, by time of day, or while you’re home.</p>
          <p>The full steps, and ways to get alerts without Argo, are in <a href="/argo/frigate-notifications-iphone">Frigate alerts with pictures on an iPhone</a>.</p>
        </>
      ),
    },
    {
      title: 'Two-way talk',
      body: (
        <p>You can talk through a camera that has a speaker, if Frigate can reach that speaker. Talk uses WebRTC, so it needs the same <a href="https://docs.frigate.video/configuration/live/#two-way-talk">Frigate setup</a> as talk in Frigate’s own page.</p>
      ),
    },
    {
      title: 'Away from home',
      body: (
        <p>Argo works anywhere your device can reach Frigate over https, for example through a VPN such as Tailscale. Argo has no tunnel of its own. Without a connection to Frigate, alerts still arrive, but without the picture, and video does not play.</p>
      ),
    },
    {
      title: 'Privacy',
      body: (
        <>
          <p>Video, pictures and clips go directly between your device and your Frigate server. There is no account with us, no ads and no analytics.</p>
          <p>Alerts pass through a relay we run, because Apple only delivers an app’s notifications when they come from its developer. Frigate encrypts each alert on your server and Argo decrypts it on your device, so the relay cannot read it. Frigate also sends the contact email from its notification settings with each alert. The relay does not store that address. What it does store is in the <a href="/argo/privacy">privacy policy</a>.</p>
        </>
      ),
    },
  ],
  questions: [
    {
      q: 'Do I need Home Assistant?',
      a: <p>No. Argo connects straight to Frigate.</p>,
    },
    {
      q: 'Is it a subscription?',
      a: <p>No. You start the 7-day trial in the app, and it does not turn into a charge. When it ends, Argo stops showing your cameras and alerts unless you buy it. One purchase covers every iPhone and iPad on your Apple Account, and Family Sharing covers your family group.</p>,
    },
    {
      q: 'Can I try it without a Frigate server?',
      a: <p>Yes. Tap “Try it with sample cameras” on the sign-in screen. The sample cameras are always free.</p>,
    },
    {
      q: 'Does it work with Frigate’s self-signed certificate?',
      a: <p>Yes. Argo shows the certificate’s fingerprint and asks you to trust it once. If the certificate changes later, Argo refuses to connect.</p>,
    },
    {
      q: 'Can other people in the house use it?',
      a: <p>Yes. Each person signs in with their own Frigate login. A code in Settings fills in the server address on their device. For help with setup, see <a href="/argo/support">Argo support</a>.</p>,
    },
  ],
  note: 'Argo is an independent app by Inceptyon Labs. It is not made or endorsed by the Frigate project.',
};
