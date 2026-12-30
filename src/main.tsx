import { StrictMode, useEffect, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { work, messages, profile } from './data'
import './styles.css'

const pages = [
  { path: '/', label: 'home' },
  { path: '/work', label: 'work' },
  { path: '/thoughts', label: 'thoughts' },
  { path: '/rv', label: 'rv' },
  { path: '/about', label: 'about' },
]

const progressKey = 'rv-portfolio-navigation-v3'
function readProgress(): number {
  try {
    const value = Number(sessionStorage.getItem(progressKey))
    return value === 4 || value === 5 ? value : 3
  } catch { return 3 }
}

function Navigation({ unlocked }: { unlocked: number }) {
  return <nav className="navigation" aria-label="Portfolio pages">
    {pages.slice(0, unlocked).map((page, index) =>
      <NavLink className={index >= 3 ? 'revealed' : undefined} key={page.path} to={page.path}
        end aria-label={`Page ${index + 1}: ${page.label}`} title={page.label}>
        {index + 1}
      </NavLink>
    )}
  </nav>
}

function Home() {
  return <section className="home-content">
    <h1>hey, i’m rajvardhan.</h1>
    <p>products, technology &amp; growth in between.</p>
    <p className="home-city">mumbai, india.</p>
  </section>
}

function Work() {
  return <section className="work-content">
    <h1>work</h1>
    <div className="work-list">
      {work.map((entry, i) => <details key={entry.name} className="work-entry">
        <summary>
          <div className="entry-name">{entry.name}</div>
          <span className="entry-toggle" aria-hidden="true"><span className="expand">+</span><span className="collapse">−</span></span>
          <div className="entry-role">{entry.role}</div>
          <div className="entry-date">{entry.dates}</div>
        </summary>
        <div className="entry-detail" id={`work-detail-${i}`}>
          {entry.details.map(detail => <p key={detail}>{detail}</p>)}
        </div>
      </details>)}
    </div>
  </section>
}

function Thoughts() {
  return <article className="thought-content">
    <h1>001 / behind the counter</h1>
    <time dateTime="2026-12-29">december 29, 2026</time>
    <p>sometimes the best product research happens outside a meeting room.</p>
  </article>
}

function RV() {
  return <section className="rv-content">
    <h1>yes, i go by rv most of the time.</h1>
    <div className="message-flow">
      {messages.map((message, index) => <img
        className="message" key={message.file} src={`/messages/${message.file}`}
        alt={message.alt} width="362" height="71"
        style={{ '--message-delay': `${index * 210 + 130}ms` } as CSSProperties}
      />)}
    </div>
  </section>
}

function About() {
  return <section className="about-content">
    <h1>a little about me</h1>
    <div className="about-body">
      <p className="first-line">i’m rajvardhan — pronounced raj-var-dhan.</p>
      <p>my path into product started with engineering. i’m interested in the space between how something works and how people actually use it.</p>
      <p>that has taken me through retail technology, fintech and growth, with analytics and ai woven into the work. i like getting close to the problem: listening to people, looking at the data, and figuring out what’s worth making simpler.</p>
      <p>i’m based in boston, with roots in mumbai. still curious about what happens on both sides of the screen.</p>
    </div>
  </section>
}

function HomeFooter() {
  return <footer className="home-footer">
    <a href={profile.linkedin} rel="noreferrer" target="_blank">linkedin</a>
    <span aria-hidden="true">/</span>
    <a href={profile.resume} rel="noreferrer" target="_blank">resume</a>
  </footer>
}

function App() {
  const location = useLocation()
  const [unlocked, setUnlocked] = useState(readProgress)

  useEffect(() => {
    if (location.pathname === '/thoughts') setUnlocked(prev => Math.max(prev, 4))
    if (location.pathname === '/rv' && unlocked >= 4) setUnlocked(prev => Math.max(prev, 5))
  }, [location.pathname, unlocked])

  useEffect(() => {
    try { sessionStorage.setItem(progressKey, String(unlocked)) } catch { /* private mode */ }
  }, [unlocked])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const page = pages.find(p => p.path === location.pathname)
    document.title = page && page.path !== '/' ? `${page.label} / rajvardhan shendge` : 'rajvardhan shendge'
  }, [location.pathname])

  const home = location.pathname === '/'
  return <div className={`site${home ? ' site-home' : ''}`}>
    <a className="skip" href="#content">skip to content</a>
    <Navigation unlocked={unlocked} />
    <main className={`page${home ? ' page-home' : ''}`} id="content" key={location.pathname} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/thoughts" element={<Thoughts />} />
        <Route path="/rv" element={unlocked >= 4 ? <RV /> : <Navigate to="/thoughts" replace />} />
        <Route path="/about" element={unlocked >= 5 ? <About /> : <Navigate to={unlocked >= 4 ? '/rv' : '/thoughts'} replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    {home && <HomeFooter />}
  </div>
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing root element')
createRoot(root).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>)
