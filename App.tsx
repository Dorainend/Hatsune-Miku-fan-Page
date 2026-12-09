import { FormEvent, useEffect, useMemo, useState } from 'react'

const A = `${import.meta.env.BASE_URL}assets`

type Page = 'home' | 'news' | 'gallery' | 'music' | 'projects' | 'forum' | 'events'

const pageMeta: Record<Page, { label: string; eyebrow: string; title: string; description: string }> = {
  home: { label: 'Главная', eyebrow: 'ФАН-СООБЩЕСТВО', title: 'HATSUNE MIKU', description: '' },
  news: { label: 'Новости', eyebrow: 'СВЕЖИЕ ПУБЛИКАЦИИ', title: 'Новости сообщества', description: 'Релизы, анонсы концертов и важные события мира Hatsune Miku.' },
  gallery: { label: 'Галерея', eyebrow: 'ТВОРЧЕСТВО ФАНАТОВ', title: 'Галерея', description: 'Иллюстрации, образы и визуальные истории от участников сообщества.' },
  music: { label: 'Музыка', eyebrow: 'СЛУШАТЬ ВМЕСТЕ', title: 'Музыка', description: 'Подборки треков, новые релизы и любимые композиции фанатов.' },
  projects: { label: 'Фан-проекты', eyebrow: 'СОЗДАНО СООБЩЕСТВОМ', title: 'Фан-проекты', description: 'Косплей, видео, переводы и интерактивные проекты участников.' },
  forum: { label: 'Форум', eyebrow: 'ОБСУЖДЕНИЯ', title: 'Форум', description: 'Темы, вопросы и дружеское общение о музыке и творчестве.' },
  events: { label: 'События', eyebrow: 'КАЛЕНДАРЬ', title: 'События', description: 'Концерты, встречи и онлайн-трансляции для поклонников Miku.' },
}

const sections = [
  { page: 'news' as Page, icon: '7ef9b.svg', title: 'Новости', text: 'Обновления, анонсы и события сообщества.' },
  { page: 'gallery' as Page, icon: 'd8d2b.svg', title: 'Галерея', text: 'Арт, иллюстрации и фан-арт сообщества.' },
  { page: 'music' as Page, icon: '3ea48.svg', title: 'Музыка', text: 'Плейлисты, каверы и новые релизы.' },
  { page: 'projects' as Page, icon: '19275.svg', title: 'Фан-проекты', text: 'Косплей, видео и креативные проекты.' },
  { page: 'forum' as Page, icon: '59142.svg', title: 'Форум', text: 'Обсуждения, темы и прямая связь.' },
  { page: 'events' as Page, icon: '805c7.svg', title: 'События', text: 'Концерты, встречи и онлайн-трансляции.' },
]

const news = [
  { id: 'n1', tag: 'РЕЛИЗ', date: '18 июня 2025', title: 'Новый музыкальный сборник Digital Stars', text: 'Двенадцать электронных треков от продюсеров из разных стран уже доступны для прослушивания.' },
  { id: 'n2', tag: 'КОНЦЕРТ', date: '14 июня 2025', title: 'Объявлены даты европейского тура', text: 'В программе — любимые хиты, новая сценография и специальные номера для каждого города.' },
  { id: 'n3', tag: 'СООБЩЕСТВО', date: '10 июня 2025', title: 'Итоги конкурса летних иллюстраций', text: 'Публикуем работы финалистов и открываем зрительское голосование.' },
  { id: 'n4', tag: 'ИГРА', date: '6 июня 2025', title: 'Ритм-игра получила большое обновление', text: 'Добавлены новые композиции, костюмы и совместные испытания.' },
]

const gallery = [
  { id: 'g1', title: 'Neon Stage', author: 'Airi', tone: 'violet' },
  { id: 'g2', title: 'Summer Voice', author: 'Mio', tone: 'coral' },
  { id: 'g3', title: 'Digital Dream', author: 'LukaDraws', tone: 'aqua' },
  { id: 'g4', title: 'Future Light', author: 'Kira', tone: 'pink' },
  { id: 'g5', title: 'City Melody', author: 'Neko', tone: 'blue' },
  { id: 'g6', title: 'First Sound', author: 'Sora', tone: 'lilac' },
]

const tracks = [
  { id: 'm1', title: 'World is Mine', artist: 'ryo (supercell)', duration: '4:12' },
  { id: 'm2', title: 'Tell Your World', artist: 'livetune', duration: '4:15' },
  { id: 'm3', title: '39 Music!', artist: 'Mikito-P', duration: '4:26' },
  { id: 'm4', title: 'Hand in Hand', artist: 'kz (livetune)', duration: '5:10' },
  { id: 'm5', title: 'Melt', artist: 'ryo (supercell)', duration: '4:16' },
]

const projects = [
  { id: 'p1', type: 'ВИДЕО', title: 'Miku Around the World', text: 'Фанатский видеопроект с кадрами из 24 городов.', progress: 78 },
  { id: 'p2', type: 'ПЕРЕВОД', title: 'Архив интервью', text: 'Перевод редких интервью с продюсерами и художниками.', progress: 54 },
  { id: 'p3', type: 'КОСПЛЕЙ', title: 'Digital Stars Lookbook', text: 'Коллективный фотоальбом сценических образов.', progress: 91 },
]

const initialTopics = [
  { id: 't1', title: 'Какой концерт вы пересматриваете чаще всего?', author: 'MikuFan39', replies: 48, category: 'Концерты' },
  { id: 't2', title: 'Делимся любимыми малоизвестными треками', author: 'neon_voice', replies: 32, category: 'Музыка' },
  { id: 't3', title: 'Советы для первого цифрового рисунка', author: 'aqua_line', replies: 21, category: 'Творчество' },
]

const events = [
  { id: 'e1', day: '28', month: 'ИЮН', title: 'Онлайн-вечер Digital Stars', place: 'Прямая трансляция', time: '19:00 МСК' },
  { id: 'e2', day: '12', month: 'ИЮЛ', title: 'Фан-встреча: летний арт-пикник', place: 'Москва, Музеон', time: '15:00' },
  { id: 'e3', day: '03', month: 'АВГ', title: 'Просмотр Magical Mirai', place: 'Голосовой канал сообщества', time: '18:30 МСК' },
  { id: 'e4', day: '31', month: 'АВГ', title: 'День рождения Hatsune Miku', place: 'Большой онлайн-фестиваль', time: 'Весь день' },
]

function getPage(): Page {
  const page = window.location.hash.replace('#/', '') as Page
  return pageMeta[page] ? page : 'home'
}

function useStoredSet(key: string) {
  const [items, setItems] = useState<Set<string>>(() => new Set(JSON.parse(localStorage.getItem(key) || '[]')))
  const toggle = (id: string) => setItems((current) => {
    const next = new Set(current)
    next.has(id) ? next.delete(id) : next.add(id)
    localStorage.setItem(key, JSON.stringify([...next]))
    return next
  })
  return [items, toggle] as const
}

export default function App() {
  const [page, setPage] = useState<Page>(getPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [joined, setJoined] = useState(() => localStorage.getItem('miku-joined') === 'true')
  const [toast, setToast] = useState('')
  const [favorites, toggleFavorite] = useStoredSet('miku-favorites')
  const [rsvp, toggleRsvp] = useStoredSet('miku-rsvp')
  const [playing, setPlaying] = useState<string | null>(null)
  const [topics, setTopics] = useState(() => JSON.parse(localStorage.getItem('miku-topics') || 'null') || initialTopics)

  useEffect(() => {
    const onHash = () => { setPage(getPage()); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
    window.addEventListener('hashchange', onHash)
    if (!window.location.hash) window.location.hash = '#/home'
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const navigate = (next: Page) => { window.location.hash = `#/${next}` }
  const join = () => {
    const next = !joined
    setJoined(next)
    localStorage.setItem('miku-joined', String(next))
    setToast(next ? 'Добро пожаловать в сообщество!' : 'Вы покинули сообщество')
  }

  const shared = { favorites, toggleFavorite, rsvp, toggleRsvp, playing, setPlaying, topics, setTopics, setToast, navigate }

  return (
    <div className="site-shell">
      <div className="design-glows" aria-hidden="true">
        <img className="glow-one" src={`${A}/590be.svg`} alt="" />
        <img className="glow-two" src={`${A}/afc92.svg`} alt="" />
        <img className="glow-three" src={`${A}/17d09.svg`} alt="" />
      </div>
      <Header page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} onSearch={() => setSearchOpen(true)} onProfile={() => setProfileOpen(true)} notificationsOpen={notificationsOpen} setNotificationsOpen={setNotificationsOpen} favorites={favorites.size} />
      <main>
        {page === 'home' ? <Home joined={joined} join={join} navigate={navigate} /> : <InnerPage page={page} {...shared} />}
      </main>
      <Footer navigate={navigate} />
      {searchOpen && <SearchModal close={() => setSearchOpen(false)} navigate={navigate} />}
      {profileOpen && <ProfileModal close={() => setProfileOpen(false)} joined={joined} favorites={favorites.size} events={rsvp.size} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}

function Header({ page, navigate, menuOpen, setMenuOpen, onSearch, onProfile, notificationsOpen, setNotificationsOpen, favorites }: any) {
  return (
    <header className="header">
      <button className="brand" onClick={() => navigate('home')} aria-label="На главную">
        <span className="brand-mark">M</span>
        <span><b>HATSUNE MIKU</b><small>Фан-сообщество</small></span>
      </button>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню"><span /><span /><span /></button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {(['home', 'news', 'gallery', 'projects', 'forum'] as Page[]).map((item) => (
          <button key={item} className={page === item ? 'active' : ''} onClick={() => navigate(item)}>{item === 'projects' ? 'Фан-арт' : pageMeta[item].label}</button>
        ))}
      </nav>
      <div className="header-actions">
        <button className="icon-button" onClick={onSearch} aria-label="Поиск"><img src={`${A}/3c717.svg`} alt="" /></button>
        <div className="popover-wrap">
          <button className="icon-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Уведомления"><img src={`${A}/bd458.svg`} alt="" /><i /></button>
          {notificationsOpen && <div className="popover notifications"><b>Уведомления</b><p>Открыта регистрация на летний арт-пикник.</p><p>В галерее появились новые работы.</p></div>}
        </div>
        <button className="icon-button" onClick={onProfile} aria-label="Профиль"><img src={`${A}/b2b2a.svg`} alt="" />{favorites > 0 && <em>{favorites}</em>}</button>
      </div>
    </header>
  )
}

function Home({ joined, join, navigate }: { joined: boolean; join: () => void; navigate: (p: Page) => void }) {
  return (
    <>
      <section className="hero content">
        <div className="hero-copy">
          <div className="eyebrow-row"><span>ФАН-СООБЩЕСТВО</span><b>Новости, арт, музыка и события</b></div>
          <h1><span>HATSUNE</span><span>MIKU</span></h1>
          <p>Присоединяйтесь к сообществу поклонников, чтобы делиться работами, обсуждать новые релизы и участвовать в событиях вместе с другими фанатами.</p>
          <div className="button-row">
            <button className="primary" onClick={join}>{joined ? 'Вы в сообществе' : 'Вступить в сообщество'}</button>
            <button className="secondary" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>О Мику</button>
          </div>
          <div className="stat-row">
            <span><img src={`${A}/a80fc.svg`} alt="" />12 480 участников</span>
            <span><img src={`${A}/3f5dc.svg`} alt="" />Ежедневные обновления</span>
          </div>
        </div>
        <div className="hero-art">
          <img src={`${A}/e510c.png`} alt="Hatsune Miku на сияющем музыкальном фоне" />
          <span>НОВЫЙ КОНТЕНТ КАЖДЫЙ ДЕНЬ</span>
        </div>
      </section>
      <section className="features content">
        <div className="section-heading"><div><h2>Избранные разделы</h2><p>Быстрый доступ к самым популярным сегментам сообщества.</p></div><button onClick={() => navigate('news')}>Смотреть все</button></div>
        <div className="section-grid">
          {sections.map((section) => <button className="section-card" key={section.page} onClick={() => navigate(section.page)}><span><img src={`${A}/${section.icon}`} alt="" /></span><b>{section.title}</b><p>{section.text}</p></button>)}
        </div>
      </section>
      <section className="about content" id="about">
        <div><span className="eyebrow">ВИРТУАЛЬНАЯ ПЕВИЦА</span><h2>Голос будущего, который создают люди</h2></div>
        <p>Hatsune Miku — виртуальная исполнительница и открытая творческая платформа. Тысячи музыкантов, художников и режиссёров по всему миру создают с ней музыку, иллюстрации и истории.</p>
      </section>
    </>
  )
}

function InnerPage(props: any) {
  const { page } = props
  return (
    <div className="inner content">
      <div className="page-hero"><span className="eyebrow">{pageMeta[page as Page].eyebrow}</span><h1>{pageMeta[page as Page].title}</h1><p>{pageMeta[page as Page].description}</p></div>
      {page === 'news' && <NewsPage {...props} />}
      {page === 'gallery' && <GalleryPage {...props} />}
      {page === 'music' && <MusicPage {...props} />}
      {page === 'projects' && <ProjectsPage {...props} />}
      {page === 'forum' && <ForumPage {...props} />}
      {page === 'events' && <EventsPage {...props} />}
    </div>
  )
}

function FavoriteButton({ id, favorites, toggleFavorite, setToast }: any) {
  const active = favorites.has(id)
  return <button className={active ? 'favorite active' : 'favorite'} onClick={() => { toggleFavorite(id); setToast(active ? 'Удалено из избранного' : 'Добавлено в избранное') }} aria-label={active ? 'Удалить из избранного' : 'Добавить в избранное'}>{active ? '♥' : '♡'}</button>
}

function NewsPage(props: any) {
  return <div className="news-grid">{news.map((item, index) => <article className={index === 0 ? 'news-card featured' : 'news-card'} key={item.id}><div className={`card-visual visual-${index + 1}`}><span>{item.tag}</span></div><div className="card-body"><small>{item.date}</small><h2>{item.title}</h2><p>{item.text}</p><button className="text-button" onClick={() => props.setToast('Материал открыт в деморежиме')}>Читать статью <span>→</span></button></div><FavoriteButton id={item.id} {...props} /></article>)}</div>
}

function GalleryPage(props: any) {
  const [filter, setFilter] = useState('Все работы')
  return <><div className="filters">{['Все работы', 'Иллюстрации', '3D', 'Косплей'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div><div className="gallery-grid">{gallery.map((item, index) => <article className={`gallery-card ${item.tone}`} key={item.id}><div className="gallery-art">{index === 0 && <img src={`${A}/e510c.png`} alt="" />}<span>M</span></div><div><span><b>{item.title}</b><small>Автор: {item.author}</small></span><FavoriteButton id={item.id} {...props} /></div></article>)}</div></>
}

function MusicPage(props: any) {
  return <div className="music-layout"><div className="album"><div className="album-art"><img src={`${A}/e510c.png`} alt="" /></div><span>ПЛЕЙЛИСТ МЕСЯЦА</span><h2>Essential Miku</h2><p>Пять композиций для знакомства с разными эпохами виртуальной сцены.</p></div><div className="track-list">{tracks.map((track, index) => <div className={props.playing === track.id ? 'track playing' : 'track'} key={track.id}><button className="play" onClick={() => { props.setPlaying(props.playing === track.id ? null : track.id); props.setToast(props.playing === track.id ? 'Воспроизведение остановлено' : `Сейчас играет: ${track.title}`) }}>{props.playing === track.id ? 'Ⅱ' : '▶'}</button><span className="track-number">{String(index + 1).padStart(2, '0')}</span><span className="track-name"><b>{track.title}</b><small>{track.artist}</small></span><time>{track.duration}</time><FavoriteButton id={track.id} {...props} /></div>)}</div></div>
}

function ProjectsPage(props: any) {
  return <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.id}><span>{project.type}</span><div className="project-symbol">{String(index + 1).padStart(2, '0')}</div><h2>{project.title}</h2><p>{project.text}</p><div className="progress-label"><small>Готовность проекта</small><b>{project.progress}%</b></div><div className="progress"><i style={{ width: `${project.progress}%` }} /></div><button className="secondary" onClick={() => props.setToast('Заявка на участие отправлена')}>Присоединиться</button></article>)}</div>
}

function ForumPage({ topics, setTopics, setToast }: any) {
  const [open, setOpen] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const title = String(data.get('title') || '').trim()
    if (title.length < 8) return setToast('Название должно содержать минимум 8 символов')
    const next = [{ id: `local-${Date.now()}`, title, author: 'Вы', replies: 0, category: String(data.get('category')) }, ...topics]
    setTopics(next); localStorage.setItem('miku-topics', JSON.stringify(next)); setOpen(false); setToast('Тема опубликована')
  }
  return <><div className="forum-toolbar"><div><b>{topics.length} активные темы</b><span>Присоединяйтесь к обсуждению</span></div><button className="primary" onClick={() => setOpen(!open)}>{open ? 'Отмена' : 'Создать тему'}</button></div>{open && <form className="topic-form" onSubmit={submit}><label>Название темы<input name="title" placeholder="О чём хотите поговорить?" required minLength={8} /></label><label>Раздел<select name="category"><option>Музыка</option><option>Концерты</option><option>Творчество</option><option>Общее</option></select></label><button className="primary" type="submit">Опубликовать</button></form>}<div className="topic-list">{topics.map((topic: any) => <button className="topic" key={topic.id} onClick={() => setToast('Тема открыта в деморежиме')}><span className="avatar">{topic.author.slice(0, 1).toUpperCase()}</span><span className="topic-main"><small>{topic.category}</small><b>{topic.title}</b><em>Автор: {topic.author}</em></span><span className="replies"><b>{topic.replies}</b><small>ответов</small></span><span className="arrow">→</span></button>)}</div></>
}

function EventsPage(props: any) {
  return <div className="events-list">{events.map((event) => { const active = props.rsvp.has(event.id); return <article className="event-card" key={event.id}><div className="date-box"><b>{event.day}</b><span>{event.month}</span></div><div className="event-info"><small>{event.time}</small><h2>{event.title}</h2><p>{event.place}</p></div><button className={active ? 'secondary attending' : 'primary'} onClick={() => { props.toggleRsvp(event.id); props.setToast(active ? 'Участие отменено' : 'Событие добавлено в ваш список') }}>{active ? 'Вы участвуете' : 'Участвовать'}</button></article> })}</div>
}

function SearchModal({ close, navigate }: { close: () => void; navigate: (p: Page) => void }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => sections.filter((s) => `${s.title} ${s.text}`.toLowerCase().includes(query.toLowerCase())), [query])
  return <div className="modal-backdrop" onMouseDown={close}><div className="modal search-modal" onMouseDown={(e) => e.stopPropagation()}><button className="modal-close" onClick={close}>×</button><span className="eyebrow">ПОИСК ПО САЙТУ</span><h2>Что вы хотите найти?</h2><label className="search-field"><img src={`${A}/3c717.svg`} alt="" /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Новости, музыка, события..." /></label><div className="search-results">{(query ? results : sections.slice(0, 4)).map((item) => <button key={item.page} onClick={() => { navigate(item.page); close() }}><img src={`${A}/${item.icon}`} alt="" /><span><b>{item.title}</b><small>{item.text}</small></span><i>→</i></button>)}{query && results.length === 0 && <p>Ничего не найдено. Попробуйте изменить запрос.</p>}</div></div></div>
}

function ProfileModal({ close, joined, favorites, events }: any) {
  return <div className="modal-backdrop" onMouseDown={close}><div className="modal profile-modal" onMouseDown={(e) => e.stopPropagation()}><button className="modal-close" onClick={close}>×</button><div className="profile-avatar">M</div><span className="eyebrow">ЛОКАЛЬНЫЙ ПРОФИЛЬ</span><h2>Гость сообщества</h2><p>Действия сохраняются только в этом браузере. Регистрация не требуется.</p><div className="profile-stats"><span><b>{favorites}</b><small>в избранном</small></span><span><b>{events}</b><small>события</small></span><span><b>{joined ? 'Да' : 'Нет'}</b><small>участник</small></span></div><button className="primary" onClick={close}>Продолжить просмотр</button></div></div>
}

function Footer({ navigate }: { navigate: (p: Page) => void }) {
  return <footer><div className="content footer-grid"><div><button className="brand footer-brand" onClick={() => navigate('home')}><span className="brand-mark">M</span><span><b>HATSUNE MIKU</b><small>Фан-сообщество</small></span></button><p>Неофициальный некоммерческий фан-сайт, созданный с любовью к музыке и творчеству.</p></div><div><b>Разделы</b>{(['news', 'gallery', 'music', 'events'] as Page[]).map((p) => <button key={p} onClick={() => navigate(p)}>{pageMeta[p].label}</button>)}</div><div><b>Сообщество</b><button onClick={() => navigate('forum')}>Форум</button><button onClick={() => navigate('projects')}>Фан-проекты</button><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a></div><div className="newsletter"><b>Следите за обновлениями</b><p>Демоверсия хранит настройки локально и не отправляет данные.</p><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Наверх ↑</button></div></div><div className="footer-bottom content"><span>© 2025 Miku Fan Community</span><span>Hatsune Miku is a trademark of Crypton Future Media, INC.</span></div></footer>
}
