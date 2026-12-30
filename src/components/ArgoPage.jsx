import { Footer, Top } from './AppPage'
import { helpLinks } from '../lib/labels'
import css from './argo.css?inline'
import script from './argo-page.js?raw'

const ART = '/home/argo'

// Each picture is an AVIF in the listed widths, with one WebP for older browsers. `tall` is the one for narrow windows.
const set = (name, widths) => widths.map((w) => `${ART}/${name}-${w}.avif ${w}w`).join(', ')
const NARROW = '(max-width: 799px)'

const Art = ({ name, widths, webp, size: [width, height], sizes, alt = '', eager = false, first = false, tall }) => (
  <picture>
    {tall && <source media={NARROW} type="image/avif" srcSet={set(tall.name, tall.widths)} sizes={tall.sizes ?? '100vw'} width={tall.size[0]} height={tall.size[1]} />}
    {tall && <source media={NARROW} srcSet={`${ART}/${tall.name}-${tall.webp}.webp`} width={tall.size[0]} height={tall.size[1]} />}
    <source type="image/avif" srcSet={set(name, widths)} sizes={sizes} />
    <img
      src={`${ART}/${name}-${webp}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={first ? 'high' : undefined}
      decoding="async"
    />
  </picture>
)

const Camera = ({ name, widths = [900, 1672], ...props }) => (
  <Art name={name} widths={widths} webp={900} size={[1672, 941]} {...props} />
)

const Phone = (props) => (
  <div className="phone">
    <Art {...props} widths={[480, 900]} webp={700} size={[1320, 2868]} sizes="(min-width: 800px) 340px, 70vw" />
  </div>
)

const Get = ({ project }) => (
  <a className="get" href={project.primary_link}>
    Download Argo
  </a>
)

/* What Home says when a camera sees something: the wording of Conditions.swift in the Argo repository.
   argo.css has one rule for each camera. */
const CAMERAS = [
  { id: 'front-door', name: 'Front Door', says: 'Someone at the front door', now: '46 s so far', alt: 'Someone with a parcel walks up to the front door' },
  { id: 'driveway', name: 'Driveway', says: 'A car in the driveway', now: '45 s so far', alt: 'A car pulls into the driveway' },
  { id: 'backyard', name: 'Backyard', says: 'A cat in the backyard', now: '3 min so far', alt: 'A cat crosses the patio to its water bowl' },
  { id: 'pool', name: 'Pool', says: 'A dog by the pool', now: '2 min so far', alt: 'A dog stands at the edge of the pool' },
  { id: 'side-gate', name: 'Side Gate', says: 'Someone at the side gate', now: '1 min so far', alt: 'Someone with a lawn mower at the side gate' },
  { id: 'front-yard', name: 'Front Yard', says: 'All quiet', alt: 'An empty front yard' },
]

/* The front door over ten minutes: the minute each picture starts, as a share of the timeline, and what it shows.
   argo-page.js reads the starts from here. */
const DOOR = [
  { name: 'door-1', from: 0, time: '1:16 PM', alt: 'Nobody at the front door' },
  { name: 'front-door', from: 50, time: '1:21 PM', alt: 'Someone walks up with a parcel' },
  { name: 'door-3', from: 60, time: '1:22 PM', alt: 'They put the parcel on the doormat' },
  { name: 'door-4', from: 70, time: '1:23 PM', alt: 'They walk away' },
  { name: 'door-5', from: 80, time: '1:24 PM', alt: 'The parcel is on the doormat' },
]

/* The quiet rules of Rules.swift: an alert is quiet only when everything in it is switched on here. */
const KINDS = [
  ['person', 'People'],
  ['car', 'Cars'],
  ['dog', 'Dogs'],
  ['cat', 'Cats'],
]
const ALERTS = [
  ['cat', 'A cat in the backyard'],
  ['dog', 'A dog by the pool'],
  ['car', 'A car in the driveway'],
  ['person', 'Someone at the front door'],
  ['both', 'Someone walking past a car'],
]

/* What most other Frigate apps don't list: compared with their App Store pages on 2026-12-27
   (inceptyon.io-audit/findings/pages-argo-sources.md). Check again before changing the heading. */
const OTHERS = [
  { to: 'cars', says: 'It says who came home', more: 'And who just left.', picture: 'driveway' },
  { to: 'cat', says: 'It can stay quiet for the cat', more: 'But not when someone is with it.', picture: 'cat-close' },
  { to: 'live', says: 'It plays live video inside the alert', more: 'Hold the alert down to watch.', picture: 'pool' },
  { to: 'day', says: 'It shows the day hour by hour', more: 'Like a weather forecast.', picture: 'strip' },
]

/* The widgets on the Home Screen, each cut from a screenshot of one iPhone. */
const WIDGETS = [
  { name: 'w-camera', alt: 'The Camera widget, small: the pool, with the time of the picture.' },
  { name: 'w-home', alt: 'The Home widget, small: someone at the front door, since 10:06 AM, checked 10:07 AM.' },
  { name: 'w-camera-wide', wide: true, alt: 'The Camera widget, medium: a car in the driveway, 10:07 AM.' },
  { name: 'w-home-wide', wide: true, alt: 'The Home widget, medium: the sentence, and the last seven hours with the number of alerts in each.' },
]

/* The saved views of Argo's own sample camera. argo.css says where each one points. */
const VIEWS = [
  ['yard', 'Whole yard'],
  ['driveway', 'Driveway'],
  ['palm', 'Palm tree'],
]
const ARROWS = [
  ['up', 'Turn up', 'm6 15 6-6 6 6'],
  ['left', 'Turn left', 'm15 6-6 6 6 6'],
  ['right', 'Turn right', 'm9 6 6 6-6 6'],
  ['down', 'Turn down', 'm6 9 6 6 6-6'],
]
const ZOOMS = [
  ['in', 'Zoom in', 'M12 5v14M5 12h14'],
  ['out', 'Zoom out', 'M5 12h14'],
]
const Hold = ({ move, label, path }) => (
  <button type="button" className={move} data-move={move} aria-label={label}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  </button>
)

const Banner = ({ project, title, place, text, thumb, children }) => (
  <div className="banner">
    <img src={project.icon} alt="" width="192" height="192" loading="lazy" decoding="async" />
    <p>
      <b>{title}</b>
      {place && <b>{place}</b>}
      <span>{text}</span>
    </p>
    {thumb && (
      <div className="thumb">
        <Camera name={thumb} widths={[360]} webp={['driveway-left', 'front-door-close'].includes(thumb) ? 560 : 900} sizes="120px" />
      </div>
    )}
    {children}
  </div>
)

const ArgoPage = ({ page, project, guides }) => (
  <>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div className="argo">
      <div className="now">
        <Top />
        <h1>{page.heading}</h1>
        <div className="sentence" aria-live="polite">
          {CAMERAS.map(({ id, says, now }) => (
            <p key={id} className={`is-${id}`}>
              <b>{says}</b>
              <span>{now ? <><em>Happening now</em> · {now}</> : 'Someone at the front door · at 1:21 PM'}</span>
            </p>
          ))}
        </div>
        <div className="scene">
          <Art
            name="open"
            widths={[1280, 1920, 2880]}
            webp={1600}
            size={[5244, 2950]}
            sizes="max(100vw, 120svh)"
            eager
            first
            alt="Someone carries a parcel to the front door of a house at sunrise."
            tall={{ name: 'open-tall', widths: [780, 1170], webp: 780, size: [2744, 2950] }}
          />
          <div className="words">
            <p>{page.lead}</p>
            <Get project={project} />
          </div>
        </div>

        <section className="say pad">
          <div className="view">
            {CAMERAS.map(({ id, alt }) => (
              <div key={id} className={`is-${id}`}>
                <Camera name={id} widths={[360, 900, 1672]} sizes="(min-width: 800px) 64vw, 100vw" alt={alt} />
              </div>
            ))}
          </div>
          <div className="text">
            <h2>Your home in one sentence</h2>
            <p className="big">Argo writes it from what Frigate sees and which camera saw it. Choose a camera to see what it says.</p>
          </div>
          <fieldset className="tiles">
            <legend>Sample cameras</legend>
            {CAMERAS.map(({ id, name }, i) => (
              <label key={id}>
                <input type="radio" name="camera" value={id} defaultChecked={i === 0} />
                <Camera name={id} widths={[360, 900]} sizes="(min-width: 800px) 11vw, 31vw" />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
          <p className="own">You can rename a camera and choose the words for where it looks, such as “at the gate”.</p>
        </section>
      </div>

      <main>
        <section className="lock pad" id="alerts">
          <div className="text">
            <h2>Alerts with a picture, straight from Frigate</h2>
            <p className="big">When Frigate raises an alert, your iPhone or iPad shows what it saw, where, and a picture. Tap it to watch live, or to play the clip if it’s over.</p>
          </div>
          <div className="screen">
            <div className="phone locked">
              <Art name="wallpaper" widths={[400, 800]} webp={640} size={[900, 1956]} sizes="(min-width: 800px) 320px, 66vw" />
              <p aria-hidden="true">
                Tuesday, June 9
                <b>1:21</b>
              </p>
            </div>
            <Banner project={project} title="Person detected in Front Porch" text="Detected on Front Door" thumb="front-door-close" />
          </div>
          <div className="text more">
            <p>
              Frigate’s own notifications are text only on an iPhone. With Argo, Frigate sends the alert and Argo adds the picture, so you need no MQTT broker, no
              Home Assistant and no extra software on your server. The steps are in <a href={guides[0].path}>Frigate alerts with pictures on an iPhone</a>.
            </p>
            <p>
              When Frigate updates an alert, Argo replaces the first one without a second sound. Away from home, the picture needs your VPN. Without it, the alert
              arrives as text.
            </p>
          </div>
        </section>

        <section className="other pad">
          <h2>Four things most Frigate apps don’t do</h2>
          <ul>
            {OTHERS.map(({ to, says, more, picture }) => (
              <li key={to}>
                <a href={`#${to}`}>
                  <span className="look">
                    {picture === 'strip' ? (
                      <Art name="strip" widths={[700]} webp={900} size={[1236, 294]} sizes="700px" />
                    ) : (
                      <Camera name={picture} widths={[360, 900]} sizes="(min-width: 800px) 19rem, 40vw" />
                    )}
                    {to === 'live' && <i>Live</i>}
                  </span>
                  <b>{says}</b>
                  <span>{more}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="car" id="cars">
          <Art
            name="car"
            widths={[1280, 2048]}
            webp={1280}
            size={[2048, 1290]}
            sizes="max(100vw, 159svh)"
            alt="A car pulls into the driveway in low sun."
            tall={{ name: 'car-tall', widths: [800, 1200], webp: 800, size: [2048, 3072] }}
          />
          <div className="banners">
            <Banner project={project} title="Maya’s home" text="Detected on Driveway" thumb="driveway" />
            <Banner project={project} title="Ben just left" text="Detected on Driveway" thumb="driveway-left" />
          </div>
          <div className="text">
            <h2>Who came home, and who just left</h2>
            <p className="big">
              <a href="https://docs.frigate.video/configuration/custom_classification/object_classification/">Teach Frigate to recognize your cars</a>,
              and the alert says whose car it is and which way it went. Your own car can stay quiet.
            </p>
            <p>Argo works out the direction from how the car moves in the picture, so the camera needs to look from the house toward the street.</p>
          </div>
        </section>

        <section className="quiet" id="cat">
          <div className="photo">
            <Art name="cat" widths={[800, 1400]} webp={900} size={[2048, 3072]} sizes="(min-width: 800px) 46vw, 100vw" alt="A cat on the patio, next to its water bowl." />
            <Banner project={project} title="The cat is at the water bowl" text="Detected on Backyard" thumb="cat-close" />
          </div>
          <div className="text">
            <h2>Quiet when it’s only the cat</h2>
            <p className="big">Choose which alerts make a sound.</p>
            <div className="switches" role="group" aria-labelledby="quiet-only">
              <p id="quiet-only">Quiet alerts with only</p>
              {KINDS.map(([value, label]) => (
                <label key={value}>
                  {label}
                  <input type="checkbox" role="switch" name="quiet" value={value} defaultChecked={value === 'cat'} />
                </label>
              ))}
            </div>
            <ul>
              {ALERTS.map(([kind, title]) => (
                <li key={kind} className={`a-${kind}`}>
                  <span>{title}</span>
                  <b className="loud">Sound</b>
                  <b className="hush">Quiet</b>
                </li>
              ))}
            </ul>
            <p>
              An alert is quiet only when everything in it is switched on. It still arrives in Notification Center, without a sound or a banner. You can also quiet a
              camera, set quiet hours, or keep it quiet while you’re home. Each iPhone and iPad has its own choices.
            </p>
            <h3>If Frigate takes your cat for a dog</h3>
            <p>
              That can happen up close. Turn on “Count dogs as cats” for that camera, and its alerts say “The cat is at the water bowl”. The place is the name of
              your zone in Frigate.
            </p>
          </div>
        </section>

        <section className="alert pad" id="live">
          <div className="text">
            <h2>Live video inside the alert</h2>
            <p className="big">Hold an alert down and its camera plays live, right there. You don’t have to open the app.</p>
            <p>Below the video you can open Argo to talk, or mark the alert as seen. An admin can also snooze the camera for an hour.</p>
          </div>
          <div className="held">
            <Banner project={project} title="Dog detected in Pool Deck" text="Detected on Pool" thumb="pool" />
            <div className="open-alert">
              <div className="card">
                <div className="live">
                  <Camera name="pool" sizes="(min-width: 800px) 44vw, 92vw" alt="The same alert, held down: the pool camera, live." />
                  <span>Live</span>
                </div>
                <p>
                  <b>Dog detected in Pool Deck</b>
                  <span>Detected on Pool</span>
                </p>
              </div>
              <ul>
                <li>Talk</li>
                <li>Mark seen</li>
                <li>Snooze this camera for an hour</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="today pad" id="day">
          <div className="text">
            <h2>The day, hour by hour</h2>
            <p className="big">Home reads like a weather forecast. Each hour shows what your cameras saw most and how many alerts there were. Tap an hour to open them.</p>
          </div>
          <div className="devices">
            <div className="ipad">
              <Art name="ipad-home" widths={[900, 1600]} webp={1100} size={[2064, 2600]} sizes="(min-width: 800px) 62vw, 92vw" alt="Home in Argo on iPad: someone at the front door, nine alerts today, and six cameras." tall={{ name: 'phone-home', widths: [480, 900], webp: 700, size: [1320, 2868], sizes: '70vw' }} />
              <div className="strip" aria-hidden="true">
                <Art name="strip" widths={[700, 1236]} webp={900} size={[1236, 294]} sizes="60vw" />
              </div>
            </div>
            <Phone name="phone-alerts" alt="The alerts on iPhone. Three new ones are at the top, with a button to play them. Six seen ones are below." />
          </div>
          <div className="text more">
            <p>New alerts come first. Play them one after another, then save or share a clip. You can filter by camera, by object and by day.</p>
          </div>
        </section>

        <section className="glance pad" id="glance">
          <div className="text">
            <h2>See it without opening Argo</h2>
            <p className="big">Put the sentence, the last seven hours or a camera’s latest picture on your Home Screen. The sentence also fits on your Lock Screen.</p>
            <p>iOS decides when a widget updates, so each one says what time it’s from.</p>
          </div>
          <div className="phones">
            <div className="phone board">
              <img className="soft" src={`${ART}/wallpaper-soft-120.webp`} width="120" height="261" alt="" loading="lazy" decoding="async" />
              <div className="widgets">
                {WIDGETS.map(({ name, wide, alt }) => (
                  <Art
                    key={name}
                    name={name}
                    widths={[wide ? 600 : 300]}
                    webp={wide ? 700 : 493}
                    size={wide ? [1049, 493] : [493, 493]}
                    sizes={wide ? '280px' : '130px'}
                    alt={alt}
                  />
                ))}
              </div>
              <div className="dock">
                <img src={project.icon} alt="" width="192" height="192" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="phone locked">
              <Art name="wallpaper" widths={[400, 800]} webp={640} size={[900, 1956]} sizes="(min-width: 800px) 300px, 68vw" />
              <p aria-hidden="true">
                Tuesday, June 9
                <b>10:08</b>
              </p>
              <div className="words">
                <b>Someone at the front door</b>
                <span>Since 10:06 AM</span>
              </div>
            </div>
          </div>
          <div className="wrist">
            <div className="watches">
              <div className="watch">
                <Art name="watch-home" widths={[422]} webp={422} size={[422, 514]} sizes="211px" alt="Argo on Apple Watch: someone at the front door, and the alerts of the last 24 hours below." />
              </div>
              <div className="watch">
                <Art name="watch-alert" widths={[422]} webp={422} size={[422, 514]} sizes="211px" alt="An alert on Apple Watch: someone with a parcel at the front door." />
              </div>
            </div>
            <div className="text">
              <h3>On your Apple Watch</h3>
              <p>
                The same sentence, the latest alerts with pictures, and a new picture from any camera. It asks your iPhone, so keep that in reach. Live video, clips and
                talk stay on the iPhone and iPad.
              </p>
            </div>
          </div>
        </section>

        <section className="back pad">
          <div className="text">
            <h2>See when the parcel came</h2>
            <p className="big">Drag the timeline under a live camera and the picture goes back with it. Let go, and the recording plays from there.</p>
          </div>
          <div className="recorder">
            <ol className="frames">
              {DOOR.map(({ name, from, time, alt }) => (
                <li key={name} data-from={from}>
                  <Camera name={name} sizes="(min-width: 800px) 72vw, 100vw" alt={alt} />
                  <span>{time}</span>
                </li>
              ))}
            </ol>
            <div className="line" hidden>
              <p>
                <span>Front Door</span>
                <output htmlFor="time">Live</output>
              </p>
              <input id="time" type="range" min="0" max="100" step="1" defaultValue="100" aria-label="Time at the front door" />
              <div className="ticks" aria-hidden="true">
                <span>1:16</span>
                <span>1:18</span>
                <span>1:20</span>
                <span>1:22</span>
                <span>1:24</span>
                <span>1:26</span>
              </div>
            </div>
          </div>
        </section>

        <section className="talk">
          <div className="photo">
            <Art name="visitor" widths={[800, 1400]} webp={900} size={[2048, 3072]} sizes="(min-width: 800px) 40vw, 100vw" alt="Someone with a parcel waits at the front door in the evening." />
          </div>
          <div className="text">
            <h2>See who it is, and answer</h2>
            <p className="big">Watch live with sound. Tap the microphone to talk through a camera’s speaker.</p>
            <p>Pinch to zoom, or swipe to the next camera.</p>
            <p>
              Talk works if the camera has a speaker that Frigate can reach. It uses WebRTC, so it needs the same <a href="https://docs.frigate.video/configuration/live/#two-way-talk">Frigate setup</a> as
              talk in Frigate’s own page.
            </p>
          </div>
          <Phone name="phone-talk" alt="The front door live on iPhone. The microphone is on, and the button says “Talking, tap to stop”." />
        </section>

        <section className="move pad" id="move">
          <div className="text">
            <h2>Turn a camera</h2>
            <p className="big">Hold an arrow and the camera turns. It stops when you let go. Plus and minus zoom in and out.</p>
          </div>
          <div className="yard">
            <Art name="yard-night" widths={[1100, 2048]} webp={1100} size={[2048, 3072]} sizes="(min-width: 1000px) 90vw, 140vw" alt="A sample camera: a front yard at night, with a palm tree and a lit house across the street." />
          </div>
          <div className="controls">
            <fieldset>
              <legend>Saved views</legend>
              {VIEWS.map(([value, label], i) => (
                <label key={value}>
                  <input type="radio" name="view" value={value} defaultChecked={i === 0} />
                  {label}
                </label>
              ))}
            </fieldset>
            <div className="turn" role="group" aria-label="Turn the sample camera" hidden>
              {ARROWS.map(([move, label, path]) => <Hold key={move} {...{ move, label, path }} />)}
            </div>
            <div className="zoom" role="group" aria-label="Zoom the sample camera" hidden>
              {ZOOMS.map(([move, label, path]) => <Hold key={move} {...{ move, label, path }} />)}
            </div>
          </div>
          <p className="which">
            This works with cameras that can move, once you’ve <a href="https://docs.frigate.video/configuration/cameras/#setting-up-camera-ptz-controls">set up their controls in Frigate</a>.
            The saved views are the ones in the camera. A fixed camera doesn’t show the arrows.
          </p>
        </section>

        <section className="places pad" id="places">
          <div className="text">
            <h2>Home and the lake house, together</h2>
            <p className="big">Do you run Frigate in more than one place? Add each one. Their cameras and alerts show together, each with the name you gave the place.</p>
            <p>Each place has its own Frigate login, and Argo sends it only to that server. If one can’t be reached, the others still work and Argo says which one it can’t see.</p>
            <p>An iPhone runs one VPN at a time. If you use Tailscale, both servers need to be on the same Tailscale network, or shared with it.</p>
          </div>
          <div className="both">
            <Art name="two-home" widths={[600, 1110]} webp={800} size={[1110, 745]} sizes="(min-width: 1000px) 40vw, 92vw" alt="Home in Argo: the four cameras of the place called Home." />
            <Art name="two-lake" widths={[600, 1110]} webp={800} size={[1110, 433]} sizes="(min-width: 1000px) 40vw, 92vw" alt="Below them, the two cameras of the place called Lake house." />
            <Banner project={project} title="Dog detected in Pool Deck" place="Lake house" text="Detected on Pool" thumb="pool" />
          </div>
        </section>

        <section className="private pad">
          <div className="text">
            <h2>Your video never reaches us</h2>
            <p className="big">Video, pictures and clips go straight from your Frigate server to your device. There is no account with us, no ads and no analytics.</p>
          </div>
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">At home</th>
                <th scope="col">Away, on your VPN</th>
                <th scope="col">Away, without it</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Alerts</th><td>Yes</td><td>Yes</td><td>Yes</td></tr>
              <tr><th scope="row">The picture in an alert</th><td>Yes</td><td>Yes</td><td className="no">No</td></tr>
              <tr><th scope="row">Live video and recordings</th><td>Yes</td><td>Yes</td><td className="no">No</td></tr>
            </tbody>
          </table>
          <div className="text columns">
            <p>Argo works anywhere your device can reach Frigate over https, for example through a VPN such as Tailscale. It has no tunnel of its own.</p>
            <p>
              Alerts pass through a relay we run, because Apple only delivers an app’s notifications when they come from its developer.
              Frigate encrypts each alert on your server and Argo decrypts it on your device, so the relay cannot read it.
            </p>
            <p>
              Frigate also sends the contact email from its notification settings with each alert. The relay does not store that address.
              What it does store is in the <a href={project.privacy}>privacy policy</a>.
            </p>
          </div>
        </section>

        <section className="start pad">
          <h2>Connect it to your Frigate</h2>
          <ol>
            <li>
              <h3>Find your server</h3>
              <p>Argo looks for Frigate on your home Wi-Fi. You can also type the address. It connects over https, on Frigate’s login port, 8971.</p>
            </li>
            <li>
              <h3>Sign in</h3>
              <p>Use your Frigate login. If Frigate made its own certificate, Argo shows its fingerprint and asks you to trust it once.</p>
            </li>
            <li>
              <h3>Turn on notifications</h3>
              <p>Restart Frigate once, and alerts start to arrive. An admin can do that from Argo.</p>
            </li>
            <li>
              <h3>Invite the others at home</h3>
              <p>A code in Settings fills in the address on their iPhone or iPad. Each person signs in with their own Frigate login.</p>
            </li>
          </ol>
          <p>You still set up cameras, zones and users in Frigate’s own web page.</p>
        </section>

        <section className="price pad">
          <h2><b>$2.99</b> once, after 7 free days</h2>
          <div className="text">
            <p>That is the US price. The trial doesn’t turn into a charge. When it ends, Argo stops showing your cameras and alerts unless you buy it.</p>
            <p>One purchase covers every iPhone and iPad on your Apple Account, with the Apple Watch app. Family Sharing covers your family group. The sample cameras are always free.</p>
            <Get project={project} />
          </div>
        </section>

        <section className="need pad">
          <div>
            <h2>What you need</h2>
            <dl>
              {page.facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2>Questions</h2>
            {page.questions.map(({ q, a }) => (
              <div key={q} className="question">
                <h3>{q}</h3>
                {a}
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="end">
        <div className="sentence">
          <h2>All quiet</h2>
          <p>Someone at the front door · at 1:21 PM</p>
        </div>
        <div className="scene">
          <Art
            name="end"
            widths={[1280, 1920, 2880]}
            webp={1600}
            size={[5244, 2950]}
            sizes="max(100vw, 120svh)"
            alt="The house at night with its lights on."
            tall={{ name: 'end-tall', widths: [780, 1170], webp: 780, size: [2500, 2650] }}
          />
          <div className="words">
            <Get project={project} />
          </div>
        </div>
      </div>

      <div className="after pad">
        <p className="help">
          {helpLinks(project)
            .filter((link) => link.label !== 'About')
            .map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
        </p>
        <p>{page.note}</p>
      </div>
      <Footer />
    </div>
    <script dangerouslySetInnerHTML={{ __html: script }} />
  </>
)

export default ArgoPage
