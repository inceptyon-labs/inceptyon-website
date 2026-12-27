import { Footer, Top } from './AppPage'
import { helpLinks } from '../lib/labels'
import css from './siren.css?inline'
import coverScript from './siren-cover.js?raw'

const ART = '/home/siren'

// Each picture is an AVIF in the listed widths, with one WebP for older browsers.
const source = (name, widths) => widths.map((w) => `${ART}/${name}-${w}.avif ${w}w`).join(', ')

const Art = ({ name, widths, webp, size: [width, height], sizes, alt = '', eager = false, tall }) => (
  <picture>
    {tall && <source media="(max-width: 759px)" type="image/avif" srcSet={source(tall.name, tall.widths)} sizes={tall.sizes} />}
    {tall && <source media="(max-width: 759px)" srcSet={`${ART}/${tall.name}-${tall.webp}.webp`} />}
    <source type="image/avif" srcSet={source(name, widths)} sizes={sizes} />
    <img
      src={`${ART}/${name}-${webp}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      draggable="false"
    />
  </picture>
)

// Part of an app screen, as WebP in two widths.
const Crop = ({ name, widths, size: [width, height], sizes, alt, className }) => (
  <img
    src={`${ART}/${name}-${widths[0]}.webp`}
    srcSet={widths.map((w) => `${ART}/${name}-${w}.webp ${w}w`).join(', ')}
    sizes={sizes}
    width={width}
    height={height}
    alt={alt}
    loading="lazy"
    decoding="async"
    className={className}
  />
)

// Treasure Island (version 2) on LibriVox: the first title in each file, and its length in seconds.
const CHAPTERS = [
  ['The Old Sea-Dog at the Admiral Benbow', 1804],
  ['The Black Spot', 1605],
  ['The Last of the Blind Man', 1575],
  ['I Go to Bristol', 1387],
  ['Powder and Arms', 1441],
  ['What I Heard in the Apple Barrel', 1667],
  ['How My Shore Adventure Began', 1463],
  ['The Man of the Island', 1563],
  ['Narrative Continued by the Doctor', 1179],
  ['Narrative Resumed by Jim Hawkins', 1591],
  ['The Attack', 1556],
  ['The Ebb-Tide Runs', 1417],
  ['I Strike the Jolly Roger', 1799],
  ['Pieces of Eight', 1957],
  ['The Black Spot Again', 1839],
  ['The Treasure Hunt', 1748],
  ['The Fall of a Chieftain', 1561],
]

// 17.7 seconds of chapter 13, from 11:13, in tenths of a second. Each stretch of speech has its start, how much
// sooner it starts with Trim Silence on Normal and on Strong, and its loudness. The pauses and the savings come
// from the app's own rules (SirenPauseDetector and SirenTrimSilence) run over the recording.
const SPEECH = [
  [0, 0, 0, [57, 52, 57, 57, 52, 83, 87, 35, 62, 58, 57, 55, 61, 72, 69, 59, 54, 60, 71, 69, 53, 69, 63, 55, 61, 57, 29, 30]],
  [41, 7.1, 9, [78, 76, 75, 74, 73, 71, 38, 67, 77, 81, 45, 51, 64, 58, 52, 76, 91, 88, 75, 51, 31, 35]],
  [78, 16.3, 20.1, [64, 77, 64, 68, 85, 81, 82, 84, 73, 60, 61, 61, 32, 4, 4, 63, 85, 95, 82, 80, 79, 27, 78, 79, 59, 45, 52, 67]],
  [118, 22, 27.7, [86, 96, 79, 65, 75, 55, 92, 91, 83, 74, 72, 74, 76, 65, 77, 74, 73, 84, 87, 78, 73, 65, 4, 4, 81, 82, 76, 51, 88, 76, 71, 76, 63, 67, 75, 71, 81, 56, 77, 69]],
  [168, 25.6, 33.2, [63, 76, 81, 86, 79, 87, 83, 78, 74]],
]
const bars = (levels) => levels.map((level, i) => `M${i * 10 + 2} ${50 - level / 2}h6v${level}h-6z`).join('')

const Wave = ({ name, level, seconds }) => (
  <div className={level ? 'row on' : 'row'}>
    <p>
      <b>{name}</b> {seconds} seconds
    </p>
    <svg viewBox="0 0 1770 100" preserveAspectRatio="none" aria-hidden="true">
      {SPEECH.map((part) => (
        <path key={part[0]} d={bars(part[3])} style={{ '--x': `${part[0] * 10}px`, '--cut': `${level ? part[level] * -10 : 0}px` }} />
      ))}
    </svg>
  </div>
)

// The genres in Popular Audiobooks, in the app's order.
const GENRES = [
  'Fiction',
  'Mysteries & Thrillers',
  'Sci-Fi & Fantasy',
  'Romance',
  'Kids & Young Adults',
  'Classics',
  'Comedy',
  'Drama & Poetry',
  'Light Novels',
  'Nonfiction',
  'Biographies & Memoirs',
  'History',
  'Business & Personal Finance',
  'Self-Development',
  'Science & Nature',
  'Religion & Spirituality',
  'Sports & Outdoors',
  'Travel & Adventure',
]

const FREE = [
  'Stream and download books',
  'Sync progress and bookmarks with your server',
  'CarPlay, car mode and the Apple Watch app',
  'Maps, the yearly goal, recaps, Read Along and Page Match',
  'Sleep timer, speed, equalizer, Voice Boost and Trim Silence',
  'Listening stats, daily goal and widgets',
  'Popular Audiobooks',
  'Get a book that someone sends you',
]
const PRO = [
  ['Recommendations from your library', 'First 3'],
  ['Send a book', 'No'],
  ['Book requests through ReadMeABook', 'No'],
  ['AI picks through Athena', 'No'],
  ['Profiles', 'No'],
  ['Server admin', 'No'],
]

const Yes = () => (
  <>
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 10.5 4.3 4.3 8.7-9.3" />
    </svg>
    <span className="sr-only">Included</span>
  </>
)

const Get = ({ project }) => (
  <a className="get" href={project.primary_link}>
    Download Siren
  </a>
)

const SirenPage = ({ page, project }) => (
  <>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div className="siren">
      <div className="open">
        <Top />
        <div
          className="scene reveal"
          role="img"
          aria-label="A ship sails out of an open book, inside a pair of headphones. The left side is in color and the right side is still a pencil sketch."
        >
          <Art
            name="open-pencil"
            widths={[1500, 2400]}
            webp={1500}
            size={[2496, 1646]}
            sizes="104vw"
            tall={{ name: 'open-pencil-tall', widths: [720, 1080], webp: 720, sizes: '100vw' }}
            eager
          />
          <div className="ink">
            <Art
              name="open-ink"
              widths={[630, 1008]}
              webp={630}
              size={[1048, 1646]}
              sizes="44vw"
              tall={{ name: 'open-ink-tall', widths: [480, 720], webp: 480, sizes: '67vw' }}
              eager
            />
          </div>
        </div>
        <div className="words">
          <h1>
            Siren for <br />
            Audiobookshelf
          </h1>
          <p>{page.lead}</p>
          <Get project={project} />
        </div>
      </div>

      <main>
        <section className="demo" style={{ '--p': '65.5%' }}>
          <div>
            <h2>Covers fill with ink as you listen</h2>
            <div className="text">
              <p>
                A new book starts as a pencil sketch. Color moves across the cover as you get further, so your library shows
                what you’ve started and what you’ve finished.
              </p>
              <p>If you prefer plain covers, you can turn this off.</p>
            </div>
          </div>
          <div className="cover reveal" role="img" aria-label="The cover of Treasure Island, part color and part pencil sketch">
            <Art name="cover-pencil" widths={[480, 800]} webp={480} size={[800, 800]} sizes="(min-width: 760px) 44vw, 90vw" />
            <div className="ink">
              <Art name="cover" widths={[480, 800]} webp={480} size={[800, 800]} sizes="(min-width: 760px) 44vw, 90vw" />
            </div>
          </div>
          <div className="hold" hidden>
            <label htmlFor="place">Drag to move through the book</label>
            <input id="place" type="range" min="0" max="1000" step="5" defaultValue="655" data-chapters={JSON.stringify(CHAPTERS)} />
          </div>
          <div className="now">
            <p className="book">Treasure Island</p>
            <p data-out="chapter">Chapter 12, The Ebb-Tide Runs</p>
            <p className="time" data-out="time">
              65%, 2h 36m left in book
            </p>
          </div>
          <p className="small from">By Robert Louis Stevenson, read by Adrian Praetzellis for LibriVox. The cover art is ours.</p>
        </section>

        <section className="home">
          <div>
            <h2>Go straight back to your book</h2>
            <div className="text">
              <p>The book you’re listening to is first on the home screen. Books someone sent you and new arrivals come after it.</p>
              <p>You can also set a yearly goal in books or hours. Each book you finish fills a spot.</p>
            </div>
            <Crop
              name="goal"
              widths={[720, 1200]}
              size={[1200, 412]}
              sizes="27rem"
              className="goal"
              alt="A yearly goal in Siren: 6 of 10 books, 4 to go, 32 days left, with the covers of finished books in a row"
            />
          </div>
          <div className="ipad">
            <Art
              name="ipad-home"
              widths={[1200, 2064]}
              webp={1200}
              size={[2064, 1965]}
              sizes="58vw"
              alt="Siren’s home screen on an iPad, with Treasure Island ready to resume, the yearly goal, two books sent by someone else and recently added books"
            />
          </div>
          <div className="phone">
            <Crop name="home" widths={[400, 700]} size={[1320, 2060]} sizes="20rem" alt="Siren’s home screen on an iPhone, with Treasure Island ready to resume at 65 percent" />
          </div>
        </section>

        <section className="map">
          <Art
            name="map"
            widths={[760, 1420]}
            webp={760}
            size={[1420, 1420]}
            sizes="(min-width: 760px) 58vw, 100vw"
            alt="Siren’s map of Treasure Island. Eleven chapters are drawn, a red marker shows the current place, and fog covers the rest."
          />
          <div className="words">
            <h2>Follow the book on a map</h2>
            <div className="text">
              <p>
                Siren draws a map for each book, with one region per chapter. Fog covers the chapters you haven’t heard yet,
                and your bookmarks are flags.
              </p>
              <p>Swipe the cover in the player to see it.</p>
            </div>
          </div>
        </section>

        <section className="listen">
          <h2>Skip the long pauses</h2>
          <div className="text">
            <p>
              Trim Silence shortens the gaps between sentences and leaves the words alone. Over the whole of Treasure Island,
              7&nbsp;hours and 32&nbsp;minutes, Normal saves almost 7&nbsp;minutes and Strong almost&nbsp;18.
            </p>
          </div>
          <div className="waves">
            <Wave name="Off" level={0} seconds="17.7" />
            <Wave name="Normal" level={1} seconds="15.1" />
            <Wave name="Strong" level={2} seconds="14.4" />
          </div>
          <p className="small">
            Part of chapter 13. Trim Silence works on downloaded books, and trims less while Voice Boost or the equalizer is on.
          </p>
          <dl>
            <div>
              <dt>Voice Boost</dt>
              <dd>Makes a voice clearer and evens out the volume. It helps most in a car.</dd>
            </div>
            <div>
              <dt>Equalizer</dt>
              <dd>Adjust seven bands yourself, or start from a preset.</dd>
            </div>
            <div>
              <dt>Sleep timer</dt>
              <dd>Stop after a set time or at the end of a chapter. Shake your phone to keep listening.</dd>
            </div>
            <div>
              <dt>Smart rewind</dt>
              <dd>After a pause, Siren can go back a little, so you hear the last sentence again.</dd>
            </div>
          </dl>
        </section>

        <section className="back">
          <h2>Pick up the story after a break</h2>
          <Crop
            name="recap"
            widths={[720, 1102]}
            size={[1102, 623]}
            sizes="(min-width: 760px) 52vw, 90vw"
            className="card"
            alt="A recap in Siren, titled Previously on Treasure Island: The pirates attacked the stockade and were driven off, but Captain Smollett was badly wounded. Jim slipped away alone, found Ben Gunn’s small boat and set out after dark to cut the Hispaniola loose."
          />
          <div className="rest">
            <div className="ways">
              <div>
                <h3>Read a short recap</h3>
                <p>If you’ve been away for three days or more, Siren sums up the last part you heard. Apple Intelligence writes it on your device.</p>
              </div>
              <div>
                <h3>Find your page</h3>
                <p>Point the camera at a page of the printed book, and Page Match finds that spot in the audio.</p>
              </div>
              <div>
                <h3>Read along</h3>
                <p>Open the ebook while you listen, and Siren highlights the words as they’re read.</p>
              </div>
            </div>
            <p className="small">
              All three need iOS or iPadOS 26 and a downloaded book. Recaps also need a device with Apple Intelligence turned on.
            </p>
          </div>
        </section>

        <section className="away">
          <h2>Take it in the car or on a walk</h2>
          <div className="scenes">
            <figure>
              <div className="view">
                <Art name="car" widths={[800, 1440]} webp={800} size={[1440, 1800]} sizes="(min-width: 760px) 50vw, 100vw" />
                <div className="phone">
                  <Crop name="car-mode" widths={[400, 700]} size={[700, 1521]} sizes="(min-width: 760px) 25vw, 50vw" alt="Car mode on an iPhone: 7:45 left in the chapter, with large play and skip buttons" />
                </div>
              </div>
              <figcaption>
                <h3>Car mode and CarPlay</h3>
                <p>
                  Car mode puts large buttons on your iPhone, and it can open by itself when the car’s Bluetooth connects.
                  CarPlay shows your home screen, library and downloads.
                </p>
              </figcaption>
            </figure>
            <figure>
              <div className="view">
                <Art name="night" widths={[800, 1440]} webp={800} size={[1440, 1800]} sizes="(min-width: 760px) 50vw, 100vw" />
                <div className="watch">
                  <Art name="watch" widths={[542]} webp={542} size={[542, 1536]} sizes="24vw" alt="Siren on an Apple Watch, with Treasure Island and The Sign of the Four ready to continue" />
                </div>
              </div>
              <figcaption>
                <h3>Apple Watch</h3>
                <p>
                  Download a book to the watch and leave your phone at home. When you have both, the watch can control what is
                  playing on your iPhone.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="stats">
          <div className="words">
            <h2>See how much you listen</h2>
            <div className="text">
              <p>
                Set a daily goal and keep a streak going. Siren also shows your hours, the genres, authors and narrators you
                listen to most, and a review of your year.
              </p>
              <p>
                The numbers come from your server, so listening in other Audiobookshelf apps counts too. Widgets put your goal
                and your week on the Home Screen.
              </p>
            </div>
          </div>
          <Crop
            name="activity"
            widths={[720, 1248]}
            size={[1248, 624]}
            sizes="(min-width: 760px) 50vw, 92vw"
            className="activity"
            alt="A calendar of listening days in Siren from July to December. Darker squares are days with more listening."
          />
          <Crop
            name="stats"
            widths={[640, 1248]}
            size={[1248, 1580]}
            sizes="(min-width: 760px) 38vw, 92vw"
            className="numbers"
            alt="Listening stats in Siren: 38 of 45 minutes today, 56 hours in all, about 13 hours this month, a 12-day streak and a longest streak of 21 days"
          />
        </section>

        <section className="find">
          <h2>Find your next book</h2>
          <ul>
            {GENRES.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
          <div className="ways">
            <div>
              <h3>Popular Audiobooks</h3>
              <p>
                The top 50 right now, overall or in any of these 18 genres. The lists come from Apple Books and the ratings from
                Audible. Open the ones you have, and mark the ones you’ve already read somewhere else.
              </p>
            </div>
            <div>
              <h3>From your own library</h3>
              <p>
                Siren suggests books like the ones you liked. With Siren Pro you also see highly rated books you haven’t started,
                and new books coming in your series.
              </p>
            </div>
          </div>
        </section>

        <section className="house">
          <div className="words">
            <h2>Send a book to someone at home</h2>
            <div className="text">
              <p>
                Pick a person and the book appears on their home screen. You can see when they start it and when they finish.
              </p>
              <p>
                This is part of Siren Pro. You need an admin account on the server to send. The person you send it to doesn’t
                need Pro.
              </p>
            </div>
          </div>
          <div className="boat">
            <Art name="boat" widths={[1200, 2400]} webp={1200} size={[2400, 1262]} sizes="(min-width: 760px) 80vw, 170vw" />
            <Crop
              name="send"
              widths={[720, 1144]}
              size={[1144, 808]}
              sizes="(min-width: 760px) 34vw, 90vw"
              className="sheet"
              alt="Sending The Time Machine in Siren, with two people to choose from and Sam selected"
            />
          </div>
          <div className="more">
            <div className="item">
              <div>
                <h3>Profiles</h3>
                <p>
                  Keep several people’s sign-ins on one device. A profile can ask for Face ID, and leaving a kids profile needs
                  Face ID or the passcode.
                </p>
              </div>
            </div>
            <div className="item">
              <div>
                <h3>Server admin</h3>
                <p>
                  With an admin account, see who is listening, manage users, scan libraries, run backups, fix chapter names, or
                  make a QR code that signs someone in.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="servers">
          <div className="words">
            <h2>Connect your other servers</h2>
            <div className="text">
              <p>
                Siren needs only Audiobookshelf. If you also run ReadMeABook or Athena, Siren Pro can use them, and the
                Connections screen shows whether each one is working.
              </p>
            </div>
          </div>
          <Crop
            name="connections"
            widths={[640, 1232]}
            size={[1232, 1464]}
            sizes="(min-width: 760px) 38vw, 92vw"
            className="list"
            alt="The Connections screen in Siren, with an Audiobookshelf server, ReadMeABook and Athena all connected"
          />
          <div className="item">
            <h3>Request a book with ReadMeABook</h3>
            <p>Ask for a book you don’t have, from search or from Popular Audiobooks, and see when it arrives.</p>
            <Crop name="requests" widths={[720, 1200]} size={[1200, 563]} sizes="(min-width: 760px) 42vw, 90vw" alt="Three requested books in Siren: one is downloading, one is being searched for and one is waiting for approval" />
          </div>
          <div className="item picks">
            <h3>Get AI picks with Athena</h3>
            <p>
              <a href="https://github.com/inceptyon-labs/athena">Athena</a> is our own open-source server. It asks an AI model
              you choose for your next books, and gives a reason for each one. The model can be Claude, GPT, Gemini, Grok,
              DeepSeek or one on your own machine.
            </p>
            <p>Siren shows you what it would share and asks before it sends anything. Kids profiles never share.</p>
            <Crop name="picks" widths={[600, 924]} size={[924, 636]} sizes="(min-width: 760px) 42vw, 90vw" alt="Three recommended books in Siren, each with a short reason" />
          </div>
        </section>

        <section className="compare">
          <h2>What is free, and what needs Pro</h2>
          <table>
            <thead>
              <tr>
                <td></td>
                <th scope="col">Free</th>
                <th scope="col">
                  Siren Pro <span>$9.99 once</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[...FREE.map((name) => [name]), ...PRO].map(([name, limit]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{limit ? <span className="no">{limit}</span> : <Yes />}</td>
                  <td>
                    <Yes />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text">
            <p>
              Siren Pro is one purchase, not a subscription, and it covers your Family Sharing group. $9.99 is the US price.
              There are no ads.
            </p>
          </div>
        </section>

        <section className="setup">
          <h2>Connect Siren to your server</h2>
          <div>
            <ol>
              <li>Download Siren from the App Store.</li>
              <li>Enter the address of your Audiobookshelf server. If your proxy expects extra HTTP headers, you can add those too.</li>
              <li>
                Sign in with your username and password, single sign-on (OpenID Connect) or an API key. Single sign-on needs{' '}
                <a className="font-semibold underline decoration-2 underline-offset-4" href="/siren/support">
                  one setting on the server
                </a>
                .
              </li>
              <li>Download a book to play it without the server. Your account needs permission to download.</li>
            </ol>
          </div>
          <dl>
            {page.facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ask">
          <h2>Questions</h2>
          <dl>
            {page.questions.map(({ q, a }) => (
              <div key={q}>
                <dt>{q}</dt>
                <dd className="text">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="end">
          <div className="scene reveal">
            <Art
              name="end-pencil"
              widths={[1600]}
              webp={1600}
              size={[3840, 1646]}
              sizes="100vw"
              tall={{ name: 'end-pencil-tall', widths: [1080], webp: 1080, sizes: '100vw' }}
            />
            <div className="ink">
              <Art
                name="end"
                widths={[1600, 2560]}
                webp={1600}
                size={[3840, 1646]}
                sizes="100vw"
                tall={{ name: 'end-tall', widths: [1080], webp: 1080, sizes: '100vw' }}
                alt="The ship, the book and the headphones, now all in color"
              />
            </div>
          </div>
          <div className="step">
            <h2>Open your library in Siren</h2>
            <Get project={project} />
            <p className="links">
              {helpLinks(project)
                .filter((link) => link.label !== 'About')
                .map((link) => (
                  <a key={link.href} href={link.href} className="link">
                    {link.label === 'Support' ? 'Get support' : 'Privacy policy'}
                  </a>
                ))}
              <a href="https://github.com/inceptyon-labs/siren" className="link">
                Source code
              </a>
            </p>
            <p className="small">{page.note}</p>
          </div>
        </section>
      </main>
    </div>
    <Footer />
    <script dangerouslySetInnerHTML={{ __html: coverScript }} />
  </>
)

export default SirenPage
