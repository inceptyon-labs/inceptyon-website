import { Footer, Top } from './AppPage'
import { helpLinks } from '../lib/labels'
import css from './mise.css?inline'
import script from './mise-page.js?raw'

const ART = '/home/mise'

// Each picture is an AVIF in the listed widths, with one WebP for older browsers. `tall` is the one for narrow windows.
const set = (name, widths) => widths.map((w) => `${ART}/${name}-${w}.avif ${w}w`).join(', ')
const NARROW = '(max-width: 799px)'

const Art = ({ name, widths, webp, size: [width, height], sizes, alt = '', eager = false, tall }) => (
  <picture>
    {tall && <source media={NARROW} type="image/avif" srcSet={set(tall.name, tall.widths)} sizes="100vw" width={tall.size[0]} height={tall.size[1]} />}
    {tall && <source media={NARROW} srcSet={`${ART}/${tall.name}-${tall.webp}.webp`} width={tall.size[0]} height={tall.size[1]} />}
    <source type="image/avif" srcSet={set(name, widths)} sizes={sizes} />
    <img src={`${ART}/${name}-${webp}.webp`} width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </picture>
)

const Grocery = ({ name, ...props }) => (
  <Art name={name} widths={[200, 400]} webp={320} size={[480, 480]} sizes="(min-width: 800px) 13vw, 22vw" {...props} />
)

const Dish = ({ name, ...props }) => (
  <Art name={`dish-${name}`} widths={[240, 480]} webp={400} size={[640, 640]} sizes="(min-width: 800px) 14vw, 40vw" {...props} />
)

const Phone = ({ name, alt }) => (
  <div className="phone">
    <Art name={`phone-${name}`} widths={[480, 900]} webp={700} size={[1320, 2868]} sizes="(min-width: 800px) 340px, 74vw" alt={alt} />
  </div>
)

const Get = ({ project }) => (
  <a className="get" href={project.primary_link}>
    Download Mise
  </a>
)

/* The groceries on the page, in the sections where Mise puts them (CategoryDictionary.json in the Mise repository).
   After the name comes the section's place on the shelf: column and row in a wide window, then in a narrow one.
   Each item has its place in the pile: across and down the window in percent, and its turn in degrees, again for a
   wide window and then a narrow one. mise.css moves the items from the pile to the shelf. */
const SHELF = [
  ['Produce', [0, 0, 0, 0], [
    ['lemons', 'Lemons', 59, 26, -14, 13, 72, -14],
    ['garlic', 'Garlic', 53, 62, 18, 88, 73, 18],
    ['tomatoes', 'Cherry tomatoes', 91, 27, 12, 50, 71, 24],
    ['avocados', 'Avocados', 83, 53, -10, 69, 82, -12],
  ]],
  ['Dairy', [2, 0, 0, 1], [
    ['butter', 'Butter', 8, 93, 16, 12, 93, 14],
    ['parmesan', 'Parmesan cheese', 41, 93, -22, 69, 96, -18],
    ['eggs', 'Eggs', 68, 78, 9, 30, 84, 8],
    ['milk', 'Milk', 96, 74, 58, 50, 86, 62],
  ]],
  ['Seafood', [4, 0, 0, 2], [['salmon', 'Salmon fillets', 68, 49, 7, 31, 71, 6]]],
  ['Frozen', [4, 1, 1, 2], [['icecream', 'Vanilla ice cream', 56, 90, -8, 88, 94, -6]]],
  ['Bakery', [5, 0, 2, 2], [['bread', 'Sourdough bread', 75, 22, 0, 70, 70, 0]]],
  ['Beverages', [5, 1, 3, 2], [['coffee', 'Coffee', 24, 92, -16, 11, 82, -12]]],
  ['Condiments', [6, 0, 0, 3], [['oil', 'Olive oil', 84, 88, 74, 50, 97, 80]]],
  ['Household', [6, 1, 2, 3], [['towels', 'Paper towels', 97, 97, -20, 89, 83, -14]]],
]

const spotOf = ([c, r, tc, tr], n, i) => ({ '--c': c + (n > 1 ? i % 2 : 0), '--r': r + (n > 1 ? i >> 1 : 0), '--tc': tc + i, '--tr': tr })
const pileOf = ([x, y, turn, tx, ty, tt]) => ({ '--x': x, '--y': y, '--turn': `${turn}deg`, '--tx': tx, '--ty': ty, '--tt': `${tt}deg` })

/* Groceries that aren't in the app's own list of 300. The app's prompt gave these sections every time it was asked
   (AICategorizationService.swift, with Apple's on-device model). Until the answer comes, an item is in Other. */
const UNUSUAL = [
  ['Gochujang', 'Condiments'],
  ['Prosciutto', 'Meat'],
  ['Za’atar', 'Spices'],
  ['Edamame', 'Produce'],
  ['Ghee', 'Dairy'],
]

/* Two made-up stores. `order` is where each section comes in the list: before Mise has learned the store, then at
   each store in the order its route passes them. The route is drawn on the plan below. */
const SECTIONS = [
  ['Produce', 'Lemons, garlic, tomatoes, avocados', [0, 0, 5]],
  ['Dairy', 'Butter, Parmesan, eggs, milk', [1, 6, 4]],
  ['Seafood', 'Salmon fillets', [2, 2, 6]],
  ['Frozen', 'Vanilla ice cream', [3, 7, 7]],
  ['Bakery', 'Sourdough bread', [4, 1, 3]],
  ['Beverages', 'Coffee', [5, 4, 1]],
  ['Condiments', 'Olive oil', [6, 3, 2]],
  ['Household', 'Paper towels', [7, 5, 0]],
]
const STORES = [
  ['new', 'A store you’re new to'],
  ['corner', 'Corner Market'],
  ['big', 'Warehouse store'],
]
// Each block: x, y, width, height, and whether its name runs down the shelf.
const PLANS = {
  corner: {
    route: 'M118 474V372H196V122H272V372H352V122H432V372H470V88H524V400H440V474',
    blocks: { Produce: [40, 214, 132, 130], Bakery: [40, 40, 132, 130], Seafood: [200, 40, 150, 50], Condiments: [218, 150, 32, 196, 1], Beverages: [298, 150, 32, 196, 1], Household: [378, 150, 32, 196, 1], Dairy: [552, 40, 48, 170, 1], Frozen: [552, 236, 48, 170, 1] },
  },
  big: {
    route: 'M520 474V400H470V122H398V372H318V122H238V88H176V236H200V372H176V440H330V474',
    blocks: { Household: [496, 150, 104, 220], Beverages: [418, 150, 32, 196, 1], Condiments: [340, 150, 32, 196, 1], Bakery: [262, 150, 32, 196, 1], Dairy: [200, 36, 230, 36], Produce: [40, 40, 112, 150], Seafood: [40, 214, 112, 80], Frozen: [40, 318, 112, 90] },
  },
}

const Plan = ({ id }) => (
  <svg viewBox="0 0 640 480" className={`plan at-${id}`} aria-hidden="true">
    {Object.entries(PLANS[id].blocks).map(([name, [x, y, w, h, down]]) => (
      <g key={name}>
        <rect x={x} y={y} width={w} height={h} rx="4" />
        <text x={x + w / 2} y={y + h / 2} transform={down ? `rotate(-90 ${x + w / 2} ${y + h / 2})` : undefined}>{name}</text>
      </g>
    ))}
    <path className="route" d={PLANS[id].route} pathLength="1" />
  </svg>
)

/* A sample trip to Corner Market. mise-page.js follows the rules of CockpitView.swift: a checked item leaves its
   section, and an item you add for a section you have passed goes to the end. */
const TRIP = [
  ['Produce', '#3f7a38', [['Lemons', '3'], ['Garlic', '2 heads'], ['Avocados', '2', 'BOGO']]],
  ['Bakery', '#a35a1f', [['Sourdough bread', '1 loaf']]],
  ['Seafood', '#2f7187', [['Salmon fillets', '2', 'SALE']]],
  ['Dairy', '#42699b', [['Butter', ''], ['Milk', '1 bottle']]],
  ['Frozen', '#5f569c', [['Vanilla ice cream', '1 pint']]],
]
const COUNT = TRIP.flatMap(([, , items]) => items).length

const Item = ({ name, amount, badge }) => (
  <label>
    <input type="checkbox" value={name} />
    <span>
      <b>{name}</b>
      {amount && <small>{amount}</small>}
    </span>
    {badge && <i>{badge}</i>}
  </label>
)

// The recipe card: what it says, and the same line as Mise saves it.
const CARD = [
  ['Penne', '12 oz'],
  ['Heavy cream', '1 cup'],
  ['Lemons', '2'],
  ['Parmesan', '1 cup, grated'],
  ['Garlic', '4 cloves'],
  ['Butter', '3 tbsp'],
  ['Basil leaves', '10'],
  ['Salt & pepper', ''],
]

const WEEK = [
  ['Monday', 'chicken', 'Herb roasted chicken'],
  ['Tuesday', 'pasta', 'Creamy lemon pasta'],
  ['Wednesday', 'salmon', 'Miso glazed salmon'],
  ['Thursday', 'tacos', 'Fish tacos'],
  ['Friday', 'risotto', 'Mushroom risotto'],
  ['Saturday'],
  ['Sunday'],
]

/* What Can I Make? The match is the share of a recipe's ingredients you have, and under 20 percent it isn't listed
   (localFuzzySearch in RecipeSearchService.swift). `has` lists the ones that can be chosen here. */
const HAVE = [
  ['garlic', 'Garlic', true],
  ['lemons', 'Lemons', true],
  ['butter', 'Butter', true],
  ['parmesan', 'Parmesan', true],
  ['salmon', 'Salmon'],
  ['avocados', 'Avocados'],
]
const RECIPES = [
  ['pasta', 'Creamy lemon pasta', 8, ['lemons', 'parmesan', 'garlic', 'butter']],
  ['risotto', 'Mushroom risotto', 6, ['parmesan', 'butter', 'garlic']],
  ['chicken', 'Herb roasted chicken', 5, ['garlic', 'lemons']],
  ['smoothie', 'Green smoothie', 4, ['lemons']],
  ['salmon', 'Miso glazed salmon', 5, ['salmon', 'garlic']],
  ['tacos', 'Fish tacos', 6, ['avocados', 'garlic']],
]
const START = new Set(HAVE.filter(([, , on]) => on).map(([id]) => id))
const matchOf = ([, , total, has]) => Math.floor((has.filter((id) => START.has(id)).length * 100) / total)

const MisePage = ({ page, project }) => (
  <>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div className="mise">
      <div className="run">
        <Top />
        <div className="stage">
          <div className="first">
            <h1>
              <img src={project.icon} alt="" width="192" height="192" />
              {page.heading}
            </h1>
            <p className="say">Write your list in any order.</p>
            <p className="lead">{page.lead}</p>
            <Get project={project} />
          </div>
          <div className="then">
            <h2 className="say">Mise sorts it for the store.</h2>
            <p>Every item goes to its section. If one lands in the wrong place, move it once and Mise remembers.</p>
          </div>
          <ul className="shelf">
            {SHELF.map(([section, spot, items]) => (
              <li key={section} style={{ '--n': items.length, ...spotOf(spot, 1, 0) }}>
                <b>{section}</b>
                <ul>
                  {items.map(([name, label, ...pile], i) => (
                    <li key={name} style={{ ...spotOf(spot, items.length, i), ...pileOf(pile) }}>
                      <Grocery name={name} alt={label} eager />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <main>
        <section className="ai pad" id="sorting">
          <div className="text">
            <h2>AI sorts what Mise doesn’t know</h2>
            <p className="big">Mise knows the sections of 300 common groceries. For anything else, AI picks one, and Mise saves the answer.</p>
          </div>
          <dl>
            {UNUSUAL.map(([item, section]) => (
              <div key={item}>
                <dt>{item}</dt>
                <dd>
                  <i aria-hidden="true">Other</i>
                  <span>{section}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="walk pad" id="order">
          <div className="text">
            <h2>It learns how you walk each store</h2>
            <p className="big">Check things off as you shop. After two trips to a store, Mise puts your list in the order you walk it.</p>
          </div>
          <form>
            <fieldset>
              <legend>Where are you shopping?</legend>
              {STORES.map(([id, label]) => (
                <label key={id}>
                  <input type="radio" name="store" value={id} defaultChecked={id === 'corner'} />
                  {label}
                </label>
              ))}
            </fieldset>
            <div className="floor">
              <svg viewBox="0 0 640 480" className="plan" aria-hidden="true">
                <path className="walls" d="M20 460V20H620V460" />
              </svg>
              <Plan id="corner" />
              <Plan id="big" />
              <p className="at-new">Mise hasn’t learned this store yet, so your list has the usual order.</p>
              <p className="says at-corner">You start in Produce here and finish in Frozen. So does your list.</p>
              <p className="says at-big">You start in Household here, and Produce comes near the end.</p>
            </div>
            <ol className="order">
              {SECTIONS.map(([name, items, [a, b, c]]) => (
                <li key={name} style={{ '--new': a, '--corner': b, '--big': c }}>
                  <b>{name}</b>
                  <span>{items}</span>
                </li>
              ))}
            </ol>
          </form>
          <p className="note">
            A trip counts when you check off at least five items on the way, not all of them at the register. This works on iPhone, at the stores you follow in Mise:
            US chains such as Publix, ALDI, Kroger and Walmart. Mise doesn’t know aisle numbers. The two stores here are made up.
          </p>
        </section>

        <section className="arrive pad" id="arrive">
          <div className="text">
            <h2>Walk in, and Mise knows the store</h2>
            <p className="big">Start shopping, and Mise sees which of your stores you’re in. Your list opens in the order it learned there.</p>
            <p>Mise can also tell you when you arrive, with the number of items on your list that are on sale. Tap the alert, and you’re shopping.</p>
            <p>
              For each store you follow, choose its location once in Settings. Both need your permission to use your location, and the alert needs it set to Always. If
              Mise can’t tell where you are, it asks which store it is.
            </p>
          </div>
          <div className="map">
            <svg viewBox="0 0 640 560" aria-hidden="true">
              <rect width="640" height="560" fill="#efe6d9" />
              <path d="M0 0H96V150H0zM488 330H640V560H488z" fill="#cfe0c8" />
              <path d="M128-10V570M456-10V570M-10 182H650M-10 416H650M292 416V570M292-10V182" fill="none" stroke="#fff" strokeWidth="30" />
              <path d="M128 570V416H456V300" fill="none" stroke="#2468d8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 15" />
              <circle className="zone" cx="530" cy="256" r="106" />
              <rect x="474" y="211" width="112" height="90" rx="8" fill="#ae5237" />
              <text x="530" y="250">Corner</text>
              <text x="530" y="273">Market</text>
            </svg>
            <i className="me" />
            <a href="#shopping">
              <img src={project.icon} alt="" width="192" height="192" loading="lazy" />
              <span>
                <b>You’re at Corner Market</b>
                2 items on your list are on sale here.
              </span>
            </a>
          </div>
        </section>

        <section className="trip pad" id="shopping">
          <div className="text">
            <h2>Shop with one hand on the cart</h2>
            <p className="big">Start Shopping turns your list into big buttons, one section after another. Try it: check off a few things, then add limes.</p>
            <ul>
              <li>Add something from a section you’ve passed, and it waits at the end of the list.</li>
              <li>Items on sale at the store you’re in are marked.</li>
              <li>Say several items at once, and each one goes on the list.</li>
              <li>The screen stays on until you’re done.</li>
              <li>You can check items off with a tap, a double tap or a swipe.</li>
            </ul>
          </div>
          <form className="cart" autoComplete="off">
            <p className="store">Corner Market</p>
            <div className="count" aria-live="polite">
              <p><b>{COUNT}</b> <span>of {COUNT} left</span></p>
              <div className="bar"><i /></div>
            </div>
            <div className="aisles">
              {TRIP.map(([section, color, items]) => (
                <fieldset key={section} style={{ '--c': color }}>
                  <legend>{section}</legend>
                  {items.map(([name, amount, badge]) => <Item key={name} name={name} amount={amount} badge={badge} />)}
                </fieldset>
              ))}
              <fieldset className="late" style={{ '--c': '#86620f' }} hidden>
                <legend>Added mid-trip <em>aisle already passed</em></legend>
              </fieldset>
              <p className="done" hidden>All done — nice trip</p>
            </div>
            <div className="add">
              <button type="button" className="limes">Add limes</button>
              <button type="reset" hidden>Start again</button>
            </div>
          </form>
          <div className="locked">
            <div className="glass">
              <p aria-hidden="true">Tuesday, June 9<b>9:41</b></p>
              <div className="live">
                <p><b>Corner Market</b><span className="checked">0 of {COUNT} checked</span></p>
                <p className="left"><b>{COUNT}</b> left</p>
                <div className="bar"><i /></div>
              </div>
            </div>
            <p>What’s left also shows on the Lock Screen, and in the Dynamic Island on iPhones that have one.</p>
          </div>
        </section>

        <section className="deal pad" id="deals">
          <div className="tag">
            <Art name="avocado" widths={[640, 1254]} webp={900} size={[1254, 1254]} sizes="(min-width: 800px) 52vw, 100vw" />
            <p>Buy one,<br />get one</p>
          </div>
          <div className="text">
            <h2>Know what’s on sale before you go</h2>
            <p className="big">Enter your US zip code and choose your stores. Mise shows this week’s deals, and you can put any of them on a list.</p>
            <p>
              The deals come from Flipp. Mise covers 16 US chains, including Publix, ALDI, Costco, Kroger, Target and Walmart. A chain appears when it has a current
              flyer for your zip code.
            </p>
            <p>While you shop, Mise matches deals to your list by name. Check that the brand and the size are the ones on sale.</p>
          </div>
        </section>

        <section className="recipe pad" id="recipes">
          <div className="text">
            <h2>Take a photo of the recipe</h2>
            <p className="big">AI turns a cookbook page or a handwritten card into a recipe. You can correct it before you save it.</p>
            <p>For recipes online, paste the link. On iPhone, you can also share the page from Safari.</p>
          </div>
          <div className="card">
            <Art name="card" widths={[540, 1086]} webp={800} size={[1086, 1448]} sizes="(min-width: 800px) 42vw, 92vw" alt="A handwritten recipe card for creamy lemon pasta" />
            <div className="read">
              <div>
                <h3>Creamy lemon pasta</h3>
                <p>4 servings</p>
                <ul>
                  {CARD.map(([name, amount], i) => (
                    <li key={name} style={{ '--i': i }}>
                      {name} {amount && <span>{amount}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="scale">
            <Phone name="scale" alt="Add to List in Mise. The pasta recipe is set to 2x: 24 oz of penne, 4 lemons and 8 cloves of garlic, for 8 servings." />
            <div className="text">
              <h3>Eight for dinner?</h3>
              <p>Choose 2x, and the amounts double on their way to your list. It goes up to 4x. Check amounts written as fractions, such as 1/2 cup.</p>
            </div>
          </div>
        </section>

        <section className="week pad" id="plan">
          <div className="text">
            <h2>Busy Thursday? Move the tacos.</h2>
            <p className="big">Plan breakfast, lunch, dinner and snacks for the week. When a day changes, drag the meal to another one.</p>
          </div>
          <ol>
            {WEEK.map(([day, dish, name]) => (
              <li key={day} className={dish === 'tacos' ? 'moves' : undefined}>
                <b>{day}</b>
                {dish && (
                  <div>
                    <Dish name={dish} />
                    <span>{name}</span>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mac pad" id="mac">
          <div className="window">
            <Art name="mac" widths={[1100, 2200]} webp={1400} size={[2360, 1520]} sizes="(min-width: 800px) 66vw, 100vw" alt="The meal plan for a week in June in Mise on a Mac" />
          </div>
          <div className="text">
            <h2>Plan on the Mac, shop with the iPhone</h2>
            <p>Lists, recipes, meal plans, deals and sharing are on both, and iCloud keeps them the same. The shopping view is only on iPhone.</p>
            <p>
              Get the Mac app from the Mac App Store, or with Homebrew: <code>brew install --cask inceptyon-labs/tap/mise-app</code>
            </p>
          </div>
        </section>

        <section className="make pad" id="make">
          <div className="text">
            <h2>What can I make?</h2>
            <p className="big">Tell Mise what you have, and it shows which of your recipes come closest. Choose from these six.</p>
            <p>The app also searches the web for recipes, and AI suggests ideas of its own.</p>
          </div>
          <form autoComplete="off">
            <fieldset className="have">
              <legend>What you have</legend>
              {HAVE.map(([id, label, on]) => (
                <label key={id}>
                  <input type="checkbox" name="have" value={id} defaultChecked={on} />
                  <Grocery name={id} sizes="(min-width: 800px) 9vw, 28vw" />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
            <ul className="found" aria-live="polite">
              {RECIPES.map((recipe) => {
                const [id, name, total, has] = recipe
                return (
                  <li key={id} data-total={total} data-has={has.join(' ')} hidden={matchOf(recipe) <= 20}>
                    <Dish name={id} />
                    <b>{matchOf(recipe)}%</b>
                    <span>{name}</span>
                  </li>
                )
              })}
            </ul>
            <p className="none" hidden>None of these recipes use enough of it.</p>
          </form>
          <p className="note">The number is the share of a recipe’s ingredients that you have. In the app, you can type what you have or say it.</p>
        </section>

        <section className="home pad" id="household">
          <Phone name="list" alt="A grocery list in Mise, sorted by section. Initials show whether Mia or Sam added each item." />
          <div className="text">
            <h2>One list for everyone at home</h2>
            <p className="big">Whoever thinks of it adds it, and everyone sees when it’s checked off.</p>
            <p>Start a household in Settings and send the invite link. You choose which lists, recipes and planned meals to share, and the rest stay private.</p>
            <p>Each person needs their own iCloud account. Anyone who has the link can join, so send it only to people you trust. Deleting the household turns the link off.</p>
            <p>Hands full? Say “Hey Siri, add eggs to Mise.”</p>
          </div>
        </section>

        <section className="data pad" id="data">
          <h2>Where your data goes</h2>
          <div>
            <p className="big">Your lists, recipes and meal plans are stored on your devices and in iCloud. Some features send data to other companies:</p>
            <dl>
              {page.sends.map(([term, text]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <p>The <a href={project.privacy}>privacy policy</a> has the details.</p>
          </div>
        </section>

        <section className="ask pad" id="questions">
          <h2>Questions</h2>
          <div>
            {page.questions.map(({ q, a }) => (
              <div className="question" key={q}>
                <h3>{q}</h3>
                {a}
              </div>
            ))}
          </div>
        </section>

        <section className="table">
          <Art name="table" widths={[960, 1536]} webp={1280} size={[1536, 1024]} sizes="max(100vw, 150svh)" tall={{ name: 'table-tall', widths: [600, 900], webp: 800, size: [900, 1024] }} />
          <div className="text pad">
            <h2>Tonight, creamy lemon pasta</h2>
            <p className="big">Mise is free on iPhone and Mac, with no ads.</p>
            <Get project={project} />
            <dl>
              {page.facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="after pad">
          <p>Mise is a product of Inceptyon Labs LLC. The food photos are computer-made samples.</p>
          <p>
            {helpLinks(project)
              .filter((link) => link.label !== 'About')
              .map((link) => <a key={link.href} href={link.href}>{{ Support: 'Get support', Privacy: 'Privacy policy', Terms: 'Terms' }[link.label]}</a>)}
          </p>
        </div>
      </main>
      <Footer />
    </div>
    <script dangerouslySetInnerHTML={{ __html: script }} />
  </>
)

export default MisePage
