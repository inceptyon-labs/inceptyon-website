import ArgoPage from '../components/ArgoPage'

export default {
  path: '/argo',
  slug: 'argo',
  kind: 'app',
  title: 'Argo: Frigate NVR app for iPhone, iPad and Apple Watch',
  description:
    'A Frigate NVR app for iPhone, iPad and Apple Watch that says what’s happening in plain words, plays live video inside the alert and stays quiet for the cat.',
  heading: 'Argo for Frigate',
  Layout: ArgoPage,
  lead: 'An iPhone, iPad and Apple Watch app for the Frigate camera recorder you run at home. It alerts you when something happens, and says what in words everyone at home understands.',
  facts: [
    ['Server', 'A Frigate server your device can reach, and a Frigate login'],
    ['Works on', 'iPhone and iPad with iOS or iPadOS 18 or later, and Apple Watch with watchOS 11 or later'],
    ['Tested with', 'Frigate 0.18'],
  ],
  questions: [
    {
      q: 'How is it different from Frigate’s own app?',
      a: (
        <p>
          Frigate’s own app is its web page, added to your Home Screen. On an iPhone its notifications are text only. Argo adds the picture, live video inside
          the alert, the names of your cars and quiet rules for each device. You still set up cameras, zones and users in Frigate’s page.
        </p>
      ),
    },
    {
      q: 'Does Argo do the recognizing?',
      a: (
        <p>
          No, your Frigate server does. Argo puts what it finds into words. Frigate looks only for people until you add cars, cats or dogs to the objects it
          tracks. For cat and dog alerts, add them to its alert labels too. To name your cars, train Frigate on pictures of them.
        </p>
      ),
    },
    {
      q: 'Do I need Home Assistant?',
      a: <p>No. Argo connects straight to Frigate.</p>,
    },
    {
      q: 'Is it a subscription?',
      a: <p>No. You start the 7-day trial in the app, and buy Argo once if you want to keep it.</p>,
    },
    {
      q: 'Can I try it without a Frigate server?',
      a: <p>Yes. Tap “Try it with sample cameras” on the sign-in screen. The sample cameras are always free.</p>,
    },
    {
      q: 'Does the Watch app work without my iPhone?',
      a: <p>No. The Watch asks your iPhone, so the iPhone has to be in reach. It works wherever the iPhone can reach Frigate, at home or on your VPN.</p>,
    },
    {
      q: 'What if Frigate’s certificate changes?',
      a: <p>Argo refuses to connect to a self-signed certificate that differs from the one you trusted. Sign in again to check the new one.</p>,
    },
    {
      q: 'What happens to alerts when I’m away?',
      a: <p>They still arrive. The picture needs a connection to your Frigate server, so without your VPN you get the text only.</p>,
    },
  ],
  note: 'Argo is an independent app by Inceptyon Labs. It is not made or endorsed by the Frigate project. The house, people, animals and cars on this page are computer-made samples, and the screens show Argo’s sample cameras.',
};
