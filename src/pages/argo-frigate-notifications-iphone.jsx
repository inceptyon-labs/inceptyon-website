export default {
  path: '/argo/frigate-notifications-iphone',
  slug: 'argo',
  kind: 'guide',
  updated: '2026-12-27',
  title: 'Frigate alerts with pictures on iPhone, no Home Assistant',
  description:
    'Frigate’s own iPhone notifications are text only. Three ways to get Frigate alerts without Home Assistant, two of them with pictures, step by step.',
  heading: 'How to get Frigate alerts with pictures on an iPhone, without Home Assistant',
  lead:
    'Frigate can send alerts to an iPhone by itself, but only as text. For a picture, use Frigate Notify, a free tool that runs on your server, or Argo, the iPhone app we make.',
  sections: [
    {
      title: 'Which way to choose',
      body: (
        <>
          <table>
            <thead>
              <tr>
                <th scope="col">Way</th>
                <th scope="col">Picture</th>
                <th scope="col">What you set up</th>
                <th scope="col">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Frigate’s own notifications</th>
                <td>No</td>
                <td>A certificate your iPhone trusts, and Frigate on the Home Screen</td>
                <td>Free</td>
              </tr>
              <tr>
                <th scope="row">Frigate Notify</th>
                <td>Yes</td>
                <td>One more container on your server, and a messaging app</td>
                <td>Free, but the messaging app may charge</td>
              </tr>
              <tr>
                <th scope="row">Argo</th>
                <td>Yes</td>
                <td>An app on the iPhone</td>
                <td>Free for 7 days, then $2.99 once (US price)</td>
              </tr>
            </tbody>
          </table>
          <p>All three need internet access on your server.</p>
        </>
      ),
    },
    {
      title: 'Turn on notifications in Frigate',
      body: (
        <>
          <p>Do this first for Frigate’s own notifications and for Argo. Frigate Notify doesn’t need it.</p>
          <ol>
            <li>Open Frigate on its login port, 8971, and sign in as an admin. Port 5000 has no login, and Frigate ties each device to a user.</li>
            <li>Open Settings, then Notifications.</li>
            <li>Enter an email address. Frigate sends no notifications without one. It goes to the push service as a contact address.</li>
            <li>Turn on the cameras you want and save.</li>
          </ol>
          <p>Frigate notifies you about alerts, not detections. If a camera only makes detections, change which objects count as alerts for it.</p>
        </>
      ),
    },
    {
      title: 'Way 1: Frigate’s own notifications, text only',
      body: (
        <>
          <p>This uses web push, which works on iOS 16.4 or later. Frigate’s documentation says only Chrome shows images in these notifications, and that browser tabs on an iPhone, Chrome included, can’t receive them.</p>
          <p>Your iPhone must trust Frigate’s https certificate. The one Frigate makes for itself is self-signed, so registration fails with it. Use a certificate for a domain name you own, either on a reverse proxy that points at port 8971 or <a href="https://docs.frigate.video/configuration/tls/">in Frigate itself</a>.</p>
          <ol>
            <li>On the iPhone, open Frigate’s https address in Safari. There should be no certificate warning.</li>
            <li>Tap Share, then Add to Home Screen. Turn on <a href="https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios">Open as Web App</a> and tap Add.</li>
            <li>Open Frigate from the new icon, not from Safari, and sign in.</li>
            <li>Open Settings, then Notifications. Tap Register This Device and allow notifications.</li>
            <li>Restart Frigate. It sends nothing to a new device until it restarts.</li>
            <li>On the same settings page, send a test notification.</li>
          </ol>
          <p>To open an alert away from home, your iPhone must be able to reach Frigate, for example over a VPN.</p>
        </>
      ),
    },
    {
      title: 'Way 2: Frigate Notify, with pictures',
      body: (
        <>
          <p>Frigate Notify is a separate open-source project that sends Frigate’s alerts and snapshots to a messaging service. Frigate’s documentation <a href="https://docs.frigate.video/integrations/third_party_extensions/#frigate-notify">lists it</a> with a link to its instructions. We have not tested it ourselves.</p>
          <ol>
            <li>In Frigate, <a href="https://docs.frigate.video/configuration/snapshots/">turn on snapshots</a>. Without them the messages have no picture.</li>
            <li>Pick a messaging service that Frigate Notify supports and install its app on the iPhone. Pushover, for example, shows the image with the notification.</li>
            <li>Copy the project’s example <code>config.yml</code>. Under <code>frigate</code>, set <code>server</code> to Frigate’s address with its port, plus a Frigate username and password. If Frigate uses its own certificate, start the address with <code>https://</code> and set <code>ignoressl</code> to <code>true</code>.</li>
            <li>Under <code>webapi</code>, set <code>enabled</code> to <code>true</code>. It then checks Frigate every 30 seconds. If you already have an MQTT broker, use <code>mqtt</code> instead.</li>
            <li>Under <code>alerts</code>, turn on your messaging service and enter its keys.</li>
            <li>Run the container <code>ghcr.io/0x2142/frigate-notify:latest</code> with your file at <code>/app/config.yml</code>.</li>
          </ol>
          <p>The picture goes through the messaging service you choose, so read its privacy terms.</p>
        </>
      ),
    },
    {
      title: 'Way 3: Argo, with pictures',
      body: (
        <>
          <p><a href="/argo">Argo</a> accepts Frigate’s self-signed certificate, so you don’t need a domain name. It needs iOS 18 or later.</p>
          <ol>
            <li>Install <a href="https://apps.apple.com/us/app/argo-for-frigate/id6837063318">Argo from the App Store</a> and sign in with Frigate’s address and your Frigate login. If Argo shows a certificate fingerprint, check it and trust it.</li>
            <li>Start the free trial.</li>
            <li>In Argo’s Settings, turn on notifications and allow them.</li>
            <li>Restart Frigate. An admin can do this from the same screen.</li>
            <li>If you’re an admin, send a test notification from the same screen. The test has no picture, but real alerts do.</li>
          </ol>
          <p>Frigate encrypts each alert and sends it to a relay we run, which passes it to Apple. The relay can’t read the alert. It can see the email address you entered in Frigate, but doesn’t store it. The <a href="/argo/privacy">privacy policy</a> lists what it stores.</p>
          <p>The picture doesn’t go through the relay. Argo gets it straight from your Frigate server. If your iPhone can’t reach the server within about five seconds, the alert arrives without the picture. Away from home, use a VPN such as Tailscale.</p>
        </>
      ),
    },
    {
      title: 'If nothing arrives',
      body: (
        <>
          <p>For ways 1 and 3, check these first:</p>
          <ul>
            <li>Frigate has restarted since you added the iPhone.</li>
            <li>The email address in Frigate’s notification settings is filled in.</li>
            <li>Frigate recorded an alert, not only a detection.</li>
            <li>The cooldown in Frigate’s settings isn’t holding alerts back.</li>
            <li>For way 1, you registered from the Home Screen icon. Some people also had to turn on Notifications in iOS Settings, under Apps, Safari, Advanced, Features.</li>
          </ul>
          <p>To see where an alert stopped, set <code>frigate.comms.webpush</code> to <code>debug</code> in Frigate’s logger settings. <a href="https://docs.frigate.video/configuration/notifications/">Frigate’s notification page</a> explains each message. For Argo, see <a href="/argo/support">Argo support</a>.</p>
        </>
      ),
    },
  ],
};
