import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { entries, pins, works, type Entry, type Picture, type Pin } from './content'

const pages = [['Home', '/'], ['Journal', '/journal'], ['Inspiration', '/inspiration'], ['My Works', '/works'], ['About', '/about']]
const shell = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16'
const kicker = 'text-[14px] font-bold uppercase tracking-[.17em] text-rust'
const heading = 'font-display text-[clamp(2.6rem,5.5vw,5rem)] font-semibold leading-[1.05] tracking-[-.045em]'
const pill = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 py-2 text-sm font-bold transition-colors'
const primary = `${pill} bg-forest text-cream hover:bg-[#505d4a]`
const outline = `${pill} border border-forest/35 bg-cream/40 hover:bg-sage`
const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-sage'
const href = (path: string) => `#${path}`

function Icon({ name, filled = false }: { name: string; filled?: boolean }) {
  const paths: Record<string, ReactNode> = {
    heart: <path d="M20.8 8.6c0 4.2-8.8 9.3-8.8 9.3s-8.8-5.1-8.8-9.3a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z" />,
    arrow: <path d="M3.5 12h16m-6-6 6 6-6 6" />,
    diagonal: <path d="M6 18 18 6M7 6h11v11" />,
    back: <path d="M20 12H4m6-6-6 6 6 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    search: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4.5 4.5" /></>,
    left: <path d="m15 5-7 7 7 7" />, right: <path d="m9 5 7 7-7 7" />,
  }
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Spark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 48 48" fill="none"><path d="M24 2c-.5 14-5 20-22 22 17 1 21 6 22 22 2-16 6-20 22-22C30 22 26 17 24 2Z" fill="currentColor" /></svg>
}

function Botanical() {
  return <svg viewBox="0 0 182 216" aria-hidden="true" className="pointer-events-none absolute right-[0%] bottom-[3%] z-30 w-[35%] max-w-[190px] rotate-9 drop-shadow-[1px_3px_2px_#403d3540]">
    <g fill="none" stroke="#697047" strokeWidth="2" strokeLinecap="round"><path d="M56 206C80 177 97 123 107 59M56 206C71 162 62 133 48 102M58 205c33-37 59-56 88-88M59 205c32-18 51-20 84-22" /></g>
    <g fill="#879064" stroke="#646f48" strokeWidth=".7"><path d="M79 171c13-4 35-5 45-22-23 4-34 9-45 22ZM88 153c-17-4-24-18-26-30 15 8 21 17 26 30ZM95 127c10-4 22-15 24-29-12 7-21 17-24 29ZM101 101C89 92 85 84 85 74c11 9 16 18 16 27ZM68 169c-10-5-21-14-22-29 10 7 18 17 22 29ZM118 149c7-12 8-22 7-30-7 9-9 20-7 30ZM98 185c9-8 21-10 28-9-7 8-17 10-28 9Z" /></g>
    {[[107, 51, 1], [49, 101, .68], [147, 113, .62], [147, 182, .47], [128, 137, .37]].map(([x,y,s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#f6e7c6" stroke="#ad9061" strokeWidth=".65">
      {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="0" cy="-14" rx="4.4" ry="12" transform={`rotate(${i * 36})`} />)}
      <circle r="7" fill="#c7964b" stroke="#8e6634" /><circle r="4" fill="#ac793b" strokeDasharray="1 2" />
    </g>)}
  </svg>
}

function Photo({ image, alt, className = '', eager = false }: Picture & { className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`grid place-items-center bg-sage px-4 text-center text-sm ${className}`}>{alt}</div>
    : <img src={`${import.meta.env.BASE_URL}little-universe/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`block w-full object-cover ${className}`} />
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect() }
    }, { threshold: .12 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`${className} ${seen ? 'animate-reveal' : ''}`}>{children}</div>
}

function HeroCollage() {
  return <figure className="relative isolate mx-auto aspect-[1.14] w-full max-w-[570px] [container-type:inline-size]">
    <div aria-hidden="true" className="absolute top-[4%] right-[5%] aspect-square w-[57%] rounded-full bg-butter/60" />
    <svg aria-hidden="true" viewBox="0 0 570 500" className="pointer-events-none absolute inset-0 size-full overflow-visible text-rust">
      <ellipse cx="288" cy="247" rx="268" ry="108" transform="rotate(-27 288 247)" fill="none" stroke="currentColor" strokeWidth="1" opacity=".58" />
      <path d="M36 274c8-17 24-32 40-46M491 156c25-16 43-38 48-55" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="526" cy="151" r="3" fill="currentColor" /><circle cx="48" cy="347" r="3" fill="currentColor" />
    </svg>
    <div aria-hidden="true" className="absolute top-[12%] left-[15%] h-[72%] w-[56%] -rotate-12 bg-sage shadow-sm [background-image:repeating-linear-gradient(0deg,transparent_0_17px,#353d3424_18px,transparent_19px)] [clip-path:polygon(0_0,100%_0,99%_96%,96%_99%,89%_97%,81%_100%,73%_97%,62%_99%,51%_97%,34%_100%,26%_98%,11%_100%,0_98%)]">
      <div className="absolute inset-y-[6%] left-[3%] w-[4%] bg-[radial-gradient(circle,var(--color-cream)_0_34%,transparent_39%)] bg-size-[100%_8%]" />
      <div className="absolute inset-y-0 left-[12%] border-l border-rust/30" />
    </div>
    <div className="absolute top-[11%] left-[23%] z-10 h-[71%] w-[49%] rotate-6 border border-forest/10 bg-cream p-[2%] pb-[6%] shadow-[2px_9px_19px_#353d3440]">
      <Photo image="desk" alt="An open journal with coffee and daisies on a linen tablecloth" eager className="h-full object-[center_48%]" />
      <span aria-hidden="true" className="absolute -top-[5%] left-[31%] h-[9%] w-[45%] -rotate-12 bg-butter/85 [clip-path:polygon(2%_0,100%_5%,96%_50%,99%_96%,0_100%,3%_72%,0_42%)]" />
      <svg aria-hidden="true" viewBox="0 0 32 74" fill="none" className="absolute -top-[8%] left-[8%] h-[23%] w-[13%] -rotate-12 text-forest drop-shadow-sm">
        <path d="M20 53V14a6 6 0 0 0-12 0v46a10 10 0 0 0 20 0V13a11 11 0 0 0-22 0v41" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M19 51V14a5 5 0 0 0-9 0v46a8 8 0 0 0 16 0V13" stroke="var(--color-butter)" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
    <div className="absolute right-[4%] bottom-[18%] z-20 h-[37%] w-[37%] rotate-12 border border-forest/10 bg-cream p-[1.6%] pb-[4%] shadow-[2px_5px_14px_#353d3438]">
      <Photo image="meadow" alt="Daisies catching the last of the evening light" eager className="h-full object-[center_48%]" />
      <span aria-hidden="true" className="absolute -top-[5%] right-[12%] h-[14%] w-[37%] rotate-12 bg-pink/90 [clip-path:polygon(0_0,99%_2%,95%_25%,100%_49%,96%_70%,100%_100%,1%_94%,5%_65%,0_43%,4%_21%)]" />
    </div>
    <div className="absolute bottom-[11%] left-[6%] z-20 grid h-[27%] w-[39%] -rotate-8 place-content-center text-center font-hand text-[clamp(1rem,6.1cqw,2.15rem)] font-semibold leading-[.91] text-forest drop-shadow-[1px_4px_4px_#353d3438]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-pink [clip-path:polygon(1%_1%,98%_0,100%_98%,90%_96%,81%_100%,69%_97%,59%_99%,47%_97%,38%_100%,28%_97%,17%_99%,0_98%)]" />
      <span>collect what<br />makes you feel<br />alive.</span>
      <svg aria-hidden="true" viewBox="0 0 75 10" className="mx-auto mt-[2%] w-[46%] text-rust"><path d="M2 6Q38 0 72 4M16 9q25-6 51-3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
    </div>
    <svg aria-hidden="true" viewBox="0 0 110 110" className="absolute top-[7%] right-[5%] z-20 w-[20%] rotate-12 bg-cream text-forest shadow-sm motion-safe:animate-float [clip-path:circle(49%)] [animation-delay:-1.4s]">
      <defs><path id="hero-postmark" d="M55 55m-33 0a33 33 0 1 1 66 0a33 33 0 1 1-66 0" /></defs>
      <circle cx="55" cy="55" r="48" fill="var(--color-pink)" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 2.5" />
      <circle cx="55" cy="55" r="43" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="55" cy="55" r="26" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fill="currentColor" className="font-sans font-bold" fontSize="12" letterSpacing="1.4"><textPath href="#hero-postmark" startOffset="25%" textAnchor="middle">LITTLE UNIVERSE</textPath></text>
      <path d="M55 39q1 15 16 16-15 1-16 16-1-15-16-16 15-1 16-16Z" fill="var(--color-rust)" />
      <path d="M42 84h26M46 88h18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
    <Spark className="absolute left-[4%] top-[18%] w-[8%] text-rust motion-safe:animate-float" />
    <Spark className="absolute left-[7%] top-[36%] w-[4%] text-rust motion-safe:animate-float [animation-delay:-2.4s]" />
    <Spark className="absolute right-[1%] top-[38%] w-[5%] text-rust motion-safe:animate-float [animation-delay:-3.4s]" />
    <Botanical />
    <figcaption className="absolute bottom-[0%] left-[30%] -rotate-4 font-hand text-[clamp(1rem,4.8cqw,1.65rem)] leading-none text-rust">fig. 01 — the little things</figcaption>
  </figure>
}

function Hero() {
  return <>
    <section className={`${shell} grid items-center gap-8 pt-8 pb-10 sm:pt-11 min-[850px]:grid-cols-[.96fr_1.04fr] min-[850px]:gap-3 min-[850px]:pt-11 min-[850px]:pb-11`}>
      <div className="relative z-10 min-w-0 min-[850px]:pb-4">
        <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mb-7">
          <p className={`${kicker} inline-flex items-center gap-2 tracking-[.13em]`}><Spark className="size-4 shrink-0" /> A digital journal by Ella</p>
          <span aria-hidden="true" className="h-px w-7 bg-rust/45 max-[380px]:hidden" />
          <span className="font-hand text-xl leading-none text-rust max-[380px]:hidden">Vol. 01</span>
        </div>
        <div className="relative w-fit max-w-full">
          <h1 className="font-display text-[clamp(3.8rem,11.7vw,7rem)] leading-[.87] font-semibold tracking-[-.065em] min-[850px]:text-[clamp(5rem,8.65vw,8.35rem)]">
            <span className="block">Little</span>
            <em className="block font-medium text-rust">Universe.</em>
          </h1>
          <div aria-hidden="true" className="absolute top-[9%] right-[4%] hidden -rotate-11 items-center gap-1 text-rust min-[475px]:flex">
            <svg viewBox="0 0 50 37" fill="none" className="w-8 sm:w-10"><path d="M48 4C33 4 20 11 4 31m1-12L3 33l15-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="font-hand text-[clamp(1rem,2.1vw,1.65rem)] leading-[.9]">notes from<br />my corner</span>
          </div>
          <svg viewBox="0 0 405 23" aria-hidden="true" className="mt-1 h-4 w-[88%] max-w-[405px] overflow-visible text-rust sm:mt-2 sm:h-5"><path d="M3 15C106 1 264 3 400 9M93 19q133-11 237-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </div>
        <p className="mt-4 max-w-[365px] text-lg leading-relaxed text-forest sm:text-xl">A little space for thoughts, stories <span className="whitespace-nowrap">&amp; inspiration.</span></p>
        <a className={`${primary} group mt-6 min-h-12 pl-5 pr-2 sm:mt-7`} href={href('/journal')}>Explore the journal <span className="grid size-8 place-items-center rounded-full border border-cream/45 transition-colors group-hover:bg-cream group-hover:text-forest"><Icon name="diagonal" /></span></a>
      </div>
      <HeroCollage />
    </section>
    <div className="border-y border-forest/20 bg-sage/90">
      <div className={`${shell} flex min-h-[53px] flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3 text-center text-sm font-bold uppercase tracking-[.12em] md:justify-between`}>
        {['Thoughts & Stories', 'Everyday Magic', 'Creative Play', 'Little Things'].map((text, i) => <div className="flex items-center gap-x-5 md:contents" key={text}>{i > 0 && <Spark className={`size-3 shrink-0 text-rust ${i === 2 ? 'hidden min-[470px]:block' : ''}`} />}<span>{text}</span></div>)}
      </div>
    </div>
  </>
}

function PageTitle({ note, title, description }: { note: string; title: string; description: string }) {
  return <div className="relative max-w-3xl pt-14 pb-10 sm:pt-20 sm:pb-12">
    <p className={`${kicker} mb-4 flex items-center gap-2`}><Spark className="size-4" />{note}</p>
    <h1 className={heading}>{title}</h1>
    <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{description}</p>
  </div>
}

function SectionTitle({ note, title, link, label }: { note: string; title: string; link: string; label: string }) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div><p className={`${kicker} mb-2`}>{note}</p><h2 className="font-display text-[clamp(2.45rem,5.1vw,4.05rem)] font-semibold leading-tight tracking-[-.045em]">{title}</h2></div>
    <a href={href(link)} className={`${outline} mb-1`}>{label}<Icon name="diagonal" /></a>
  </div>
}

type Favorites = { saved: string[]; toggle: (id: string) => void }

function Heart({ id, title, saved, toggle }: Favorites & { id: string; title: string }) {
  const active = saved.includes(id)
  return <button type="button" aria-label={`Favorite: ${title}`} aria-pressed={active} onClick={() => toggle(id)} className={`${iconButton} bg-cream text-rust shadow-sm`}><Icon name="heart" filled={active} /></button>
}

function EntryCard({ entry, group, favorites }: { entry: Entry; group: string; favorites: Favorites }) {
  const link = href(`/${group}/${entry.id}`)
  return <article className="group relative min-w-0 rounded-[5px] border border-forest/15 bg-[#fbf7ee] p-[11px] shadow-[0_4px_11px_#362b1e0d] transition-transform hover:-translate-y-1">
    <div className="relative overflow-hidden rounded-[2px]">
      <a href={link} aria-label={`Read ${entry.title}`} className="block"><Photo {...entry} className="aspect-[1.68] transition-transform duration-500 group-hover:scale-[1.035]" /></a>
      <div className="absolute top-2.5 right-2.5"><Heart id={`${group}/${entry.id}`} title={entry.title} {...favorites} /></div>
    </div>
    <div className="px-2 pt-4 pb-2">
      <p className="text-sm font-bold text-rust">{entry.category}</p>
      <h2 className="mt-1 font-display text-[1.65rem] font-semibold leading-snug"><a href={link} className="hover:underline">{entry.title}</a></h2>
      <p className="mt-2 text-base leading-relaxed text-muted">{entry.summary}</p>
      <p className="mt-2 flex min-h-11 items-center justify-between gap-2 text-sm text-muted">{entry.label}<a href={link} className={iconButton} aria-label={`Open ${entry.title}`}><Icon name="diagonal" /></a></p>
    </div>
  </article>
}

function PinCard({ pin, open, favorites, compact = false }: { pin: Pin; open: () => void; favorites: Favorites; compact?: boolean }) {
  return <figure className="group relative break-inside-avoid rounded-[4px] border border-forest/15 bg-[#fbf7ee] p-2 shadow-[0_4px_12px_#362b1e15]">
    <button className="block w-full overflow-hidden rounded-[2px]" onClick={open} aria-label={`Enlarge ${pin.title}`}>
      <Photo {...pin} className={`${compact ? 'aspect-[1.45]' : pin.tall ? 'aspect-[.86]' : 'aspect-[1.38]'} transition-transform duration-500 group-hover:scale-105`} />
    </button>
    <div className="absolute right-4 top-4"><Heart id={`inspiration/${pin.id}`} title={pin.title} {...favorites} /></div>
    <figcaption className="flex flex-wrap items-center justify-between gap-x-3 px-2 py-2"><span className="font-hand text-2xl font-bold">{pin.title}</span><span className="text-sm text-muted">{pin.collection}</span></figcaption>
  </figure>
}

function Home({ favorites, open }: { favorites: Favorites; open: (items: Pin[], i: number) => void }) {
  const preview = pins.slice(0, 3)
  return <>
    <Hero />
    <section className={`${shell} pt-13 pb-16 sm:pt-[59px] sm:pb-22`}>
      <Reveal>
        <SectionTitle note="01 / FROM THE JOURNAL" title="Lately, in words." link="/journal" label="View all entries" />
        <div className="grid gap-5 sm:grid-cols-2 min-[940px]:grid-cols-3">{entries.slice(0, 3).map(entry => <EntryCard key={entry.id} entry={entry} group="journal" favorites={favorites} />)}</div>
      </Reveal>
    </section>
    <section className="border-y border-forest/15 bg-butter/25 py-14 sm:py-20">
      <Reveal className={shell}>
        <SectionTitle note="02 / THE MOODBOARD" title="Things I’m drawn to." link="/inspiration" label="Browse inspiration" />
        <div className="grid gap-5 sm:grid-cols-3">{preview.map((pin, i) => <PinCard key={pin.id} pin={pin} open={() => open(preview, i)} favorites={favorites} compact />)}</div>
      </Reveal>
    </section>
    <section className={`${shell} grid items-center gap-6 py-14 md:grid-cols-[1fr_auto] md:py-20`}>
      <div><p className={kicker}>03 / A LITTLE HELLO</p><h2 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">I’m Ella. I made this corner.</h2><p className="mt-4 max-w-md leading-relaxed text-muted">I write, make things with paper, and take more pictures of the afternoon light than I know what to do with.</p></div>
      <a className={outline} href={href('/about')}>A little more about me <Icon name="diagonal" /></a>
    </section>
  </>
}

function Filters({ values, current, change, label }: { values: string[]; current: string; change: (value: string) => void; label: string }) {
  return <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
    {values.map(value => <button key={value} aria-pressed={current === value} onClick={() => change(value)} className={current === value ? primary : outline}>{value}</button>)}
  </div>
}

function Journal({ favorites }: { favorites: Favorites }) {
  const [query, search] = useState('')
  const [category, select] = useState('All entries')
  const [sort, changeSort] = useState('newest')
  const matches = entries.filter(e => (category === 'All entries' || e.category === category) && `${e.title} ${e.category} ${e.summary} ${e.body.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()))
  if (sort === 'oldest') matches.reverse()
  return <section className={`${shell} pb-20`}>
    <PageTitle note="01 / THE JOURNAL" title="Lately, in words." description="Notes on paying attention, making things, and finding a slower way through an ordinary day." />
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-y border-forest/20 py-5">
      <Filters label="Journal categories" values={['All entries', ...new Set(entries.map(e => e.category))]} current={category} change={select} />
      <div className="flex w-full flex-wrap gap-2 sm:w-auto">
        <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-forest/35 bg-cream/50 px-4 text-sm focus-within:ring-2 sm:flex-auto">
          <Icon name="search" /><input type="search" aria-label="Search journal entries" placeholder="Search entries" value={query} onChange={e => search(e.target.value)} className="w-full min-w-0 outline-none! sm:w-32" />
        </label>
        <select aria-label="Sort journal entries" value={sort} onChange={e => changeSort(e.target.value)} className={`${outline} pr-2`}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>
      </div>
    </div>
    <p aria-live="polite" className="mb-4 text-sm text-muted">{matches.length} {matches.length === 1 ? 'entry' : 'entries'}</p>
    {matches.length ? <div className="grid gap-5 sm:grid-cols-2 min-[940px]:grid-cols-3">{matches.map(entry => <EntryCard key={entry.id} entry={entry} group="journal" favorites={favorites} />)}</div>
      : <div className="rounded-md bg-sage/50 p-8"><p>No entries match your search.</p><button className={`${outline} mt-4`} onClick={() => { search(''); select('All entries'); changeSort('newest') }}>Clear filters</button></div>}
  </section>
}

function Inspiration({ favorites, open }: { favorites: Favorites; open: (items: Pin[], i: number) => void }) {
  const [collection, select] = useState('All collections')
  const matches = pins.filter(pin => collection === 'All collections' || pin.collection === collection)
  return <section className={`${shell} pb-20`}>
    <PageTitle note="02 / THE MOODBOARD" title="Things I’m drawn to." description="An ever-growing pinboard of favorite colors, textures, and quiet little scenes." />
    <div className="mb-7"><Filters label="Moodboard collections" values={['All collections', ...new Set(pins.map(pin => pin.collection))]} current={collection} change={select} /></div>
    <div className={`gap-5 space-y-5 sm:columns-2 ${matches.length > 3 ? 'lg:columns-3' : ''}`}>{matches.map((pin, i) => <PinCard key={pin.id} pin={pin} favorites={favorites} open={() => open(matches, i)} />)}</div>
  </section>
}

function Works({ favorites }: { favorites: Favorites }) {
  return <section className={`${shell} pb-20`}>
    <PageTitle note="03 / THE STUDIO" title="My works." description="A few things I’ve made with my hands, a camera, and whatever paper I had around." />
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{works.map(entry => <EntryCard key={entry.id} entry={entry} group="works" favorites={favorites} />)}</div>
  </section>
}

function About() {
  const timeline = [
    ['2020', 'A notebook that went everywhere', 'I started carrying a little notebook on walks and writing down pieces of conversations and things I wanted to remember.'],
    ['2022', 'Back to making with my hands', 'I took a bookbinding class and fell in love with the small decisions that make a handmade object feel like yours.'],
    ['2024', 'My first little zine', 'Soft Edges gave my growing pile of paper scraps somewhere to go, and gave me the nerve to share more of what I make.'],
    ['2025', 'Little Universe begins', 'I wanted a place for all of it: the writing, the pictures, and the work that doesn’t fit neatly into either.'],
  ]
  return <section className={`${shell} pb-20`}>
    <div className="grid items-center gap-6 pb-12 md:grid-cols-[1.1fr_.9fr]">
      <div><PageTitle note="04 / A LITTLE HELLO" title="Hi, I’m Ella." description="Writer, paper person, and collector of small things." /><p className="max-w-lg text-base leading-8 text-muted">Little Universe is my digital notebook. I started it to keep the thoughts and projects that otherwise end up scattered between desk drawers, camera rolls, and the backs of envelopes.</p></div>
      <figure className="relative mx-auto mt-5 w-[87%] max-w-sm rotate-3 bg-[#fffbf2] p-3 shadow-lg"><Photo image="desk" alt="Ella’s journal and coffee on a linen-covered desk" className="aspect-[1.23]" /><figcaption className="pt-2 text-center font-hand text-2xl text-rust">where most things begin</figcaption><span aria-hidden="true" className="absolute -top-2 left-[35%] h-7 w-[30%] -rotate-6 bg-butter/80" /></figure>
    </div>
    <Reveal className="grid gap-12 border-t border-forest/20 pt-11 lg:grid-cols-[1.2fr_.8fr]">
      <div><h2 className="mb-7 font-display text-4xl">My creative journey</h2><ol className="ml-2 border-l border-forest/35">{timeline.map(([year, title, text]) => <li key={year} className="relative pb-7 pl-7 before:absolute before:top-1.5 before:-left-[6px] before:size-[11px] before:rounded-full before:bg-rust"><span className={kicker}>{year}</span><h3 className="mt-1 font-display text-2xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{text}</p></li>)}</ol></div>
      <div className="h-fit rounded-sm border border-forest/20 bg-sage/55 p-7 sm:p-9"><Spark className="mb-4 size-7 text-rust" /><h2 className="font-display text-3xl">Things I love</h2><p className="mt-3 leading-7">Botanical gardens, poetry in the margins, early morning walks, and a good flea market.</p><h2 className="mt-7 font-display text-3xl">Things I make</h2><ul className="mt-4 flex flex-wrap gap-2">{['Personal essays', 'Collage', 'Bookbinding', 'Editorial design', 'Photography'].map(skill => <li className="rounded-full border border-forest/30 bg-cream/60 px-3 py-2 text-sm" key={skill}>{skill}</li>)}</ul></div>
    </Reveal>
  </section>
}

function Detail({ entry, group, favorites }: { entry: Entry; group: string; favorites: Favorites }) {
  const related = (group === 'journal' ? entries : works).filter(item => item.id !== entry.id).slice(0, 2)
  return <article className={`${shell} pt-7 pb-20`}>
    <a href={href(`/${group}`)} className={outline}><Icon name="back" /> Back to {group === 'journal' ? 'the journal' : 'my works'}</a>
    <div className="mx-auto max-w-4xl pt-9">
      <p className={kicker}>{entry.category}</p><h1 className={`${heading} mt-3`}>{entry.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{entry.summary}</p>
      <div className="my-5 flex items-center justify-between gap-4 border-t border-forest/20 pt-3"><p className="text-sm text-muted">{entry.label}</p><Heart id={`${group}/${entry.id}`} title={entry.title} {...favorites} /></div>
      <Photo {...entry} eager className="aspect-[1.5] max-h-[470px] rounded-sm shadow-md" />
      <div className="mx-auto mt-8 max-w-2xl space-y-6 text-lg leading-[1.85] text-forest">{entry.body.map(text => <p key={text}>{text}</p>)}</div>
    </div>
    <div className="mx-auto mt-14 max-w-4xl border-t border-forest/20 pt-9"><h2 className="mb-6 font-display text-3xl">{group === 'journal' ? 'More from the journal' : 'More from the studio'}</h2><div className="grid gap-5 sm:grid-cols-2">{related.map(item => <EntryCard entry={item} group={group} key={item.id} favorites={favorites} />)}</div></div>
  </article>
}

function Modal({ title, close, children, wide, onKeyDown }: { title: string; close: () => void; children: ReactNode; wide?: boolean; onKeyDown?: (e: KeyboardEvent<HTMLDialogElement>) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={ref} aria-label={title} onKeyDown={onKeyDown} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className={`fixed inset-0 m-auto max-h-[91dvh] w-[calc(100%-2rem)] ${wide ? 'max-w-3xl' : 'max-w-xl'} overflow-y-auto rounded-md border border-forest/25 bg-cream p-0 text-forest shadow-2xl backdrop:bg-forest/70`}>
    <div className="p-4 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3"><h2 className="font-display text-2xl">{title}</h2><button className={iconButton} onClick={close} aria-label="Close dialog" autoFocus><Icon name="close" /></button></div>
      {children}
    </div>
  </dialog>
}

function Lightbox({ items, index, setIndex, close, favorites }: { items: Pin[]; index: number; setIndex: (i: number) => void; close: () => void; favorites: Favorites }) {
  const pin = items[index]
  const step = (n: number) => setIndex((index + n + items.length) % items.length)
  return <Modal title={pin.title} close={close} wide onKeyDown={e => { if (items.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1) } }}>
      <Photo key={pin.id} {...pin} eager className="h-[min(56dvh,540px)] rounded-sm bg-[#ebe3d6] object-contain!" />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm" aria-live="polite">{pin.collection} · {index + 1} of {items.length}</p>
        <div className="flex items-center gap-1">
          <Heart id={`inspiration/${pin.id}`} title={pin.title} {...favorites} />
          {items.length > 1 && <><button className={iconButton} onClick={() => step(-1)} aria-label="Previous image"><Icon name="left" /></button><button className={iconButton} onClick={() => step(1)} aria-label="Next image"><Icon name="right" /></button></>}
        </div>
      </div>
  </Modal>
}

function Saved({ favorites, close, open }: { favorites: Favorites; close: () => void; open: (items: Pin[], i: number) => void }) {
  const savedItems = [
    ...entries.map(item => ({ ...item, group: 'journal' })),
    ...pins.map(item => ({ ...item, group: 'inspiration', category: item.collection })),
    ...works.map(item => ({ ...item, group: 'works' })),
  ].filter(item => favorites.saved.includes(`${item.group}/${item.id}`))
  return <Modal title="Saved favorites" close={close}>
    <p className="mb-4 text-sm text-muted">Favorites are saved in this browser.</p>
    {savedItems.length ? <ul className="divide-y divide-forest/20">{savedItems.map(item => {
      const id = `${item.group}/${item.id}`
      const label = <><Photo {...item} className="size-14! shrink-0 rounded-sm" /><span><span className="block font-semibold">{item.title}</span><span className="block text-sm text-muted">{item.category}</span></span></>
      const classes = 'flex min-w-0 flex-1 items-center gap-3 text-left hover:underline'
      return <li key={id} className="flex items-center justify-between gap-2 py-3">{item.group === 'inspiration'
        ? <button className={classes} onClick={() => { close(); open(pins, pins.findIndex(pin => pin.id === item.id)) }}>{label}</button>
        : <a className={classes} href={href(`/${id}`)} onClick={close}>{label}</a>}
        <Heart id={id} title={item.title} {...favorites} /></li>
    })}</ul> : <p className="rounded-sm bg-sage/60 p-5">Nothing saved yet. Tap a heart on an article, image, or project to keep it here.</p>}
  </Modal>
}

function readPath() { return window.location.hash.replace(/^#/, '') || '/' }

export default function App() {
  const [path, setPath] = useState(readPath)
  const [mobile, setMobile] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [lightbox, setLightbox] = useState<{ items: Pin[]; i: number } | null>(null)
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const result: unknown = JSON.parse(localStorage.getItem('little-universe-favorites') ?? '[]')
      return Array.isArray(result) ? result.filter((item): item is string => typeof item === 'string') : []
    } catch { return [] }
  })
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const onChange = () => {
      setPath(readPath()); setMobile(false); setShowSaved(false); setLightbox(null)
      window.scrollTo({ top: 0, behavior: 'instant' })
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  useEffect(() => {
    try { localStorage.setItem('little-universe-favorites', JSON.stringify(saved)) } catch { /* Favorites still work for this visit. */ }
  }, [saved])
  const [group, id] = path.split('/').slice(1)
  const detail = (group === 'journal' ? entries : group === 'works' ? works : []).find(entry => entry.id === id)
  useEffect(() => {
    const label = detail?.title ?? pages.find(([, link]) => link === path)?.[0]
    document.title = label === 'Home' ? 'Little Universe' : `${label ?? 'Page not found'} — Little Universe`
  }, [path, detail])
  const favorites = { saved, toggle: (id: string) => setSaved(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]) }
  const open = (items: Pin[], i: number) => setLightbox({ items, i })
  const navLink = (link: string) => (link === '/' ? path === '/' : path === link || path.startsWith(`${link}/`))
  return <>
    <a href="#main" onClick={e => { e.preventDefault(); main.current?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-cream focus:p-3">Skip to content</a>
    <header className="relative z-30 border-b border-forest/20">
      <div className={`${shell} flex min-h-[73px] items-center justify-between gap-4`}>
        <a href={href('/')} onClick={() => setMobile(false)} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-display text-[1.4rem] font-bold tracking-[-.045em] sm:text-[1.55rem]"><Spark className="size-[21px] text-rust" /> Little Universe<span className="-ml-1.5 text-rust">.</span></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 min-[760px]:flex lg:gap-7">
          {pages.map(([name, link]) => <a key={link} href={href(link)} aria-current={navLink(link) ? 'page' : undefined} className={`inline-flex min-h-11 items-center border-b-2 px-1 text-sm font-semibold transition-colors hover:text-rust ${navLink(link) ? 'border-rust text-rust' : 'border-transparent'}`}>{name}</a>)}
        </nav>
        <div className="flex items-center gap-1">
          <button onClick={() => { setMobile(false); setShowSaved(true) }} className={`${iconButton} relative border border-forest/25`} aria-label={`Saved favorites (${saved.length})`}><Icon name="heart" filled={saved.length > 0} />{saved.length > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid min-w-5 place-content-center rounded-full bg-pink px-1 text-xs font-bold">{saved.length}</span>}</button>
          <button className={`${iconButton} min-[760px]:hidden`} aria-expanded={mobile} aria-controls="mobile-navigation" aria-label={mobile ? 'Close navigation' : 'Open navigation'} onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'close' : 'menu'} /></button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!mobile} className="absolute inset-x-0 top-full space-y-1 border-y border-forest/20 bg-cream p-4 shadow-lg min-[760px]:hidden" onKeyDown={e => { if (e.key === 'Escape') { setMobile(false); document.querySelector<HTMLElement>('button[aria-controls="mobile-navigation"]')?.focus() } }}>
        {pages.map(([name, link]) => <a key={link} href={href(link)} onClick={() => setMobile(false)} aria-current={navLink(link) ? 'page' : undefined} className={`flex min-h-11 items-center rounded-sm px-4 font-semibold hover:bg-sage/55 ${navLink(link) ? 'bg-sage/55 text-rust' : ''}`}>{name}</a>)}
      </nav>
    </header>
    <main id="main" tabIndex={-1} ref={main} className="min-h-[65vh] focus:outline-none">
      <div key={path} className={path === '/' ? undefined : 'animate-reveal'}>
        {path === '/' ? <Home favorites={favorites} open={open} />
          : path === '/journal' ? <Journal favorites={favorites} />
          : path === '/inspiration' ? <Inspiration favorites={favorites} open={open} />
          : path === '/works' ? <Works favorites={favorites} />
          : path === '/about' ? <About />
          : detail && path === `/${group}/${detail.id}` ? <Detail entry={detail} group={group} favorites={favorites} />
          : <section className={`${shell} pb-20`}><PageTitle note="404 / NOT FOUND" title="A little lost?" description="This page doesn’t exist. There’s still plenty to see back home." /><a className={primary} href={href('/')}>Back to home <Icon name="arrow" /></a></section>}
      </div>
    </main>
    <footer className="bg-forest text-cream">
      <div className={`${shell} grid gap-7 py-10 md:grid-cols-[1fr_auto] md:items-center`}>
        <div><a className="inline-flex min-h-11 items-center gap-2 font-display text-3xl tracking-tight" href={href('/')}><Spark className="size-5 text-butter" /> Little Universe.</a><p className="mt-1 text-sm">A little space for thoughts, stories &amp; inspiration.</p></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4">{pages.map(([name, link]) => <a className="inline-flex min-h-11 items-center text-sm hover:underline" href={href(link)} key={link}>{name}</a>)}</nav>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cream/25 pt-3 text-sm md:col-span-2"><span>© {new Date().getFullYear()} Little Universe</span><span className="font-hand text-xl text-butter">Made by Ella, with care.</span></div>
      </div>
    </footer>
    {showSaved && <Saved favorites={favorites} close={() => setShowSaved(false)} open={open} />}
    {lightbox && <Lightbox items={lightbox.items} index={lightbox.i} setIndex={i => setLightbox({ ...lightbox, i })} close={() => setLightbox(null)} favorites={favorites} />}
  </>
}
