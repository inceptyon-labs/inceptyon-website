import { Footer, Top } from './AppPage'
import { helpLinks } from '../lib/labels'
import css from './ithaca.css?inline'
import script from './ithaca-page.js?raw'

const ART = '/home/ithaca'
const CC25 = 'https://creativecommons.org/licenses/by/2.5/'
const CC3 = 'https://creativecommons.org/licenses/by/3.0/'
const SA3 = 'https://creativecommons.org/licenses/by-sa/3.0/'
const CC4 = 'https://creativecommons.org/licenses/by/4.0/'

// Each picture is an AVIF in the listed widths, with one WebP for older browsers. `tall` is the one for narrow windows.
const set = (name, widths) => widths.map((w) => `${ART}/${name}-${w}.avif ${w}w`).join(', ')
const NARROW = '(max-width: 699px)'

const Art = ({ name, widths, webp, size: [width, height], sizes, alt = '', eager = false, first = false, tall }) => (
  <picture>
    {tall && <source media={NARROW} type="image/avif" srcSet={set(tall.name, tall.widths)} sizes={tall.sizes} width={tall.size[0]} height={tall.size[1]} />}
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

const Phone = (props) => (
  <Art {...props} widths={[480, 900]} webp={700} size={[1320, 2868]} sizes="(min-width: 1000px) 400px, 75vw" />
)

const Sintel = ({ first }) => (
  <Art
    name="sintel"
    widths={[960, 1920]}
    webp={1280}
    size={[1920, 1080]}
    sizes="max(100vw, 178svh)"
    eager
    first={first}
    tall={{ name: 'sintel-tall', widths: [748], webp: 748, sizes: '100vw', size: [748, 1080] }}
  />
)

const Get = ({ project }) => (
  <a className="get" href={project.primary_link}>
    Download Ithaca
  </a>
)

/* The file checker. Each choice is [value, label]. Each result is [when, changed, title, text]: `when` names the
   choices it needs, and ithaca.css has one rule for each. The rules are Ithaca 1.0.5's: StreamResolver.swift and
   docs/playback.md in the Ithaca repository. */
const TRACKS = [
  {
    name: 'picture',
    title: 'Picture',
    start: 'dv8',
    choices: [
      ['dv8', 'Dolby Vision 8'],
      ['dv7', 'Dolby Vision 7'],
      ['hdr', 'HDR10, HDR10+ or HLG'],
      ['sdr', 'Standard range'],
    ],
    results: [
      ['dv8', false, 'The original Dolby Vision video', 'Plex repackages the MKV while it plays and copies the video as it is.'],
      ['dv7', true, 'Dolby Vision 8.1', 'Your Apple TV rewrites the Dolby Vision data while it plays, and leaves out the second layer that profile 7 has.'],
      ['hdr', false, 'The original HDR video', 'Plex repackages the MKV while it plays and copies the video as it is.'],
      ['sdr', false, 'The original video', 'None of the sound or subtitle choices here make Plex convert it.'],
    ],
  },
  {
    name: 'sound',
    title: 'Sound',
    start: 'truehd',
    choices: [
      ['ddp', 'Dolby Atmos in Dolby Digital Plus'],
      ['truehd', 'Dolby TrueHD'],
      ['dts', 'DTS or DTS-HD'],
    ],
    results: [
      ['ddp', false, 'Dolby Atmos', 'Plex copies the track as it is, with up to 8 channels.'],
      ['ddp-ass', true, 'Surround, without Atmos', 'ASS subtitles on a standard range video need a player that can’t pass Atmos on.'],
      ['truehd-hdr', true, 'Surround, without Atmos', 'Plex converts the track, normally to lossless FLAC. The picture isn’t touched.'],
      ['truehd-sdr', true, 'Surround, without Atmos', 'Ithaca decodes the track itself, but not its Atmos part.'],
      ['dts-hdr', true, 'Surround', 'Plex converts the track, normally to lossless FLAC. The picture isn’t touched.'],
      ['dts-sdr', false, 'Surround', 'Ithaca decodes the track itself.'],
    ],
  },
  {
    name: 'subtitles',
    title: 'Subtitles',
    start: 'pgs',
    choices: [
      ['srt', 'SRT'],
      ['pgs', 'PGS, from a Blu-ray'],
      ['ass', 'ASS'],
    ],
    results: [
      ['srt', false, 'The same text', 'It’s drawn over the picture, which stays as it is.'],
      ['pgs', false, 'The subtitles from the disc', 'Ithaca draws them over the picture, which stays as it is.'],
      ['ass-hdr', true, 'The same text, in a plain style', 'The picture stays HDR. The subtitles lose their fonts, colors and positions.'],
      ['ass-sdr', false, 'Fonts, colors and positions kept', 'Ithaca draws them the way the file describes.'],
    ],
  },
]

const Track = ({ name, title, start, choices, results }) => (
  <div className="track">
    <fieldset>
      <legend>{title}</legend>
      <div className="choices">
        {choices.map(([value, label]) => (
          <label key={value}>
            <input type="radio" name={name} value={value} defaultChecked={value === start} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
    <div className="results" aria-live="polite">
      {results.map(([when, changed, heading, text]) => (
        <div key={when} className={`result on-${when}`}>
          <svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true">
            <path d={changed ? 'M0 8H52L68 32H120' : 'M0 20H120'} vectorEffect="non-scaling-stroke" />
          </svg>
          <p>
            <b>{heading}</b>
            <span>{changed ? 'Changed. ' : 'Unchanged. '}{text}</span>
          </p>
        </div>
      ))}
    </div>
  </div>
)

const Poster = ({ film, title, className }) => (
  <picture className={className}>
    <source type="image/avif" srcSet={`${ART}/poster-${film}.avif`} />
    <img src={`${ART}/poster-${film}.webp`} width="300" height="450" alt={title} loading="lazy" decoding="async" />
  </picture>
)

const LICENSES = { [CC25]: 'CC BY 2.5', [CC3]: 'CC BY 3.0', [SA3]: 'CC BY-SA 3.0', [CC4]: 'CC BY 4.0' }
const CREDITS = [
  ['Elephants Dream', '2006', CC25],
  ['Big Buck Bunny', '2008', CC3],
  ['Sintel', '2010', CC3],
  ['Tears of Steel', '2012', CC3],
  ['Caminandes: Gran Dillama', '2013', SA3],
  ['Glass Half', '2015', CC4],
  ['The Daily Dweebs', '2017', CC4],
  ['Spring', '2019', CC4],
  ['Coffee Run', '2020', CC4],
  ['Sprite Fright', '2021', CC4],
  ['Charge', '2022', CC4],
  ['Wing It!', '2023', CC4],
]

const IthacaPage = ({ page, project, guides }) => (
  <>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div className="ithaca">
      <div className="open">
        <div className="run">
          <div className="stage">
            <div className="first">
              <div className="full" aria-hidden="true">
                <Sintel first />
              </div>
              <Top />
              <div className="words">
                <h1>{page.heading}</h1>
                <p>{page.lead}</p>
                <Get project={project} />
              </div>
            </div>
            <div className="device">
              <Art
                name="home-tv"
                widths={[1100, 1920]}
                webp={1280}
                size={[3840, 2160]}
                sizes="88vw"
                eager
                alt="Home in Ithaca: the film Sintel, with a button to resume it from 8 minutes."
                tall={{ name: 'home-phone', widths: [480, 900], webp: 700, sizes: '66vw', size: [1320, 2868] }}
              />
              <div className="over" aria-hidden="true">
                <Sintel />
              </div>
            </div>
          </div>
        </div>
        <div className="caption pad">
          <h2>Nothing you didn’t add</h2>
          <p className="big">Home opens on what you were watching. Every row under it comes from your own libraries, with no ads and no promoted shows.</p>
        </div>
      </div>

      <main>
        <section className="check pad">
          <div className="intro">
            <h2>Your 4K stays 4K</h2>
            <p className="big">Choose what’s in your file to see what you get. The example is an MKV, played at home on an Apple TV 4K with an HDR TV.</p>
          </div>
          <form className="tracks">
            {TRACKS.map((track) => (
              <Track key={track.name} {...track} />
            ))}
          </form>
          <div className="notes">
            <div>
              <h3>When Plex converts the video</h3>
              <ul>
                <li>VP9 or AV1 video above 1440p, on a device too slow to decode it.</li>
                <li>Dolby Vision profile 5, if your server can’t repackage it.</li>
                <li>A file that fails to play directly.</li>
                <li>A lower quality that you pick in the player. It applies only to what you’re watching.</li>
              </ul>
            </div>
            <div>
              <h3>What else affects HDR</h3>
              <p>HDR10+ needs an Apple TV 4K, 3rd generation or later. VobSub subtitles, the kind on DVDs, make an HDR file play in standard range.</p>
              <p>
                We haven’t yet confirmed on a TV that these files show as Dolby Vision. The guide has what we know:{' '}
                {guides.map((guide) => (
                  <a key={guide.path} href={guide.path}>{guide.heading}</a>
                ))}
                .
              </p>
            </div>
          </div>
        </section>

        <section className="servers pad">
          <h2>All your servers in one library</h2>
          <div className="shelf">
            <p className="tag one" aria-hidden="true">Your server</p>
            <p className="tag two" aria-hidden="true">A friend’s server</p>
            <Poster film="sintel" title="Sintel" />
            <div className="both">
              <Poster film="spring" title="" className="late" />
              <Poster film="spring" title="Spring, from both servers" />
            </div>
            <Poster film="bunny" title="Big Buck Bunny" />
            <Poster film="charge" title="Charge" />
            <Poster film="coffee" title="Coffee Run" className="late" />
            <Poster film="sprite" title="Sprite Fright" className="late" />
          </div>
          <div className="text">
            <p>Home and search combine every server you connect, your own and the ones shared with you. A title that Ithaca recognizes on two of them appears once. If one server fails to start it, Ithaca tries the other.</p>
            <p>The library list keeps each server’s libraries separate, and Live TV comes from the first server in your order.</p>
          </div>
        </section>

        <section className="pick pad">
          <div className="text">
            <h2>Can’t pick? Just say it.</h2>
            <p className="big">Pick Something suggests three titles from your libraries. Set the length, the genre and who’s watching, and leave out what you’ve seen.</p>
            <p>With Describe It, you type what you’re in the mood for instead. Your device works it out by itself, using Apple’s on-device model where there is one and a list of phrases everywhere else. With Seerr connected, it also suggests titles to request.</p>
            <p>Describe It is the one paid feature in Ithaca. You can also let it ask your own Athena server. Ithaca asks you first and tells you what it sends.</p>
          </div>
          <div className="device">
            <Phone name="pick-phone" alt="Pick Something on iPhone. The text says “something animated and short”, and the three picks are Coffee Run, Wing It! and Sprite Fright." />
            <div className="typed" aria-hidden="true" />
            <div className="veil" aria-hidden="true" />
            <div className="veil" aria-hidden="true" />
            <div className="veil" aria-hidden="true" />
          </div>
        </section>

        <section className="request">
          <div className="phone">
            <div className="around" aria-hidden="true">
              <Art name="dweebs" widths={[960, 1920]} webp={1280} size={[1920, 1080]} sizes="(min-width: 1000px) 1070px, 200vw" />
            </div>
            <div className="device">
              <Phone name="request-phone" alt="The Daily Dweebs in Ithaca, with a Request Movie button." />
            </div>
          </div>
          <div className="text">
            <h2>Don’t have it? Request it.</h2>
            <p className="big">
              If you run <a href="https://docs.seerr.dev">Seerr</a>, Overseerr or Jellyseerr, search also shows titles that aren’t on
              your server, and you can request them.
            </p>
            <p>Home shows how far each request has come. Your iPhone and iPad can notify you when one arrives.</p>
          </div>
        </section>

        <section className="next pad">
          <div className="crop">
            <Art name="upnext" widths={[480, 900]} webp={700} size={[1320, 1560]} sizes="(min-width: 1000px) 40vw, 90vw" alt="Up Next on iPhone: Gran Dillama, season 1, episode 2, plays in 5 seconds." />
          </div>
          <div className="text">
            <h2>One more episode</h2>
            <p className="big">Up Next offers the next episode when the credits start. Turn on Are You Still Watching?, and it checks before it goes on.</p>
            <ul>
              <li>Skip the intro with one button.</li>
              <li>Stop on one device and continue on another.</li>
              <li>Search for missing subtitles, and Plex downloads them.</li>
              <li>Start SharePlay on iPhone or iPad to watch with other people. Apple TV can join.</li>
              <li>Use AirPlay and Picture in Picture from iPhone and iPad.</li>
              <li>On iPhone and iPad, ask Siri to play a title or the next episode.</li>
            </ul>
          </div>
        </section>

        <section className="offline pad">
          <div className="text">
            <h2>Downloaded before takeoff</h2>
            <p className="big">On iPhone and iPad, download a movie, an episode, a season or a whole show.</p>
          </div>
          <div className="device">
            <Phone name="downloads" alt="Downloads on iPhone, with posters of films saved for offline." />
          </div>
          <div className="text more">
            <p>Smart Downloads keeps the next episodes of a show on your device and removes the ones you’ve watched. What you watch offline counts in Plex once you’re back online.</p>
            <p>A downloaded HDR file in an MKV plays in standard range. Apple TV has no downloads.</p>
          </div>
        </section>

        <section className="also pad">
          <h2>Also in Ithaca</h2>
          <dl>
            <div>
              <dt>Live TV</dt>
              <dd>Plex Live TV and its channel guide.</dd>
            </div>
            <div>
              <dt>Plex Home</dt>
              <dd>Everyone uses their own profile, with their own progress.</dd>
            </div>
            <div>
              <dt>Library order</dt>
              <dd>Put your libraries in the order you want, and hide the ones you don’t use.</dd>
            </div>
            <div>
              <dt>Apple TV Home Screen</dt>
              <dd>Continue Watching shows above your apps when Ithaca is in the top row.</dd>
            </div>
          </dl>
        </section>

        <section className="price pad">
          <h2>Free, except Describe It</h2>
          <div className="text">
            <p className="big">Everything else on this page is free, and there are no ads. Try Describe It free for 7 days. To keep it, pay $4.99 once (US price).</p>
            <p>The trial doesn’t turn into a charge. One purchase covers Apple TV, iPhone and iPad, and Family Sharing includes it.</p>
            <Get project={project} />
          </div>
        </section>

        <section className="private pad">
          <h2>It sends us nothing</h2>
          <div className="text">
            <p className="big">Ithaca has no analytics, no tracking and no account with us. It talks to Plex and to the servers you connect.</p>
            <p>
              The <a href={project.privacy}>privacy policy</a> has the details. The code is open, under AGPL-3.0, on{' '}
              <a href="https://github.com/inceptyon-labs/ithaca">GitHub</a>.
            </p>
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
        <div className="frame">
          <Art name="skyline" widths={[960, 1920, 2880]} webp={1600} size={[3840, 1714]} sizes="max(100vw, 150svh)" />
        </div>
        <div className="words">
          <h2>The player your Plex deserves</h2>
          <Get project={project} />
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
        <div className="credits">
          <h2>Films on this page</h2>
          <p>All by the Blender Foundation and Blender Studio. We cropped and darkened some of the pictures.</p>
          <ul>
            {CREDITS.map(([title, year, license]) => (
              <li key={title}>
                <span>{title} ({year})</span> <a href={license}>{LICENSES[license]}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="credits">{page.note}</p>
      </div>
      <Footer />
    </div>
    <script dangerouslySetInnerHTML={{ __html: script }} />
  </>
)

export default IthacaPage
