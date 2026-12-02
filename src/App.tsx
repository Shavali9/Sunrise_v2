import { useEffect, useState, type ReactNode } from 'react'
import { Nav } from './sections/Nav'
import { Hero } from './sections/Hero'
import { Network } from './sections/Network'
import { Closing, Education, Expertise, Glance, Infrastructure, Initiatives, Innovation, Leadership, Milestones, Philosophy, Pillars, WhoWeAre } from './sections/Corporate'
import { Contact, Footer, MobileBar } from './sections/Close'
import { usePath, seg } from './router'
import { hospitals } from './data'
import { pages } from './sitemap'
import { ContactPage, DepartmentDetail, DepartmentsPage, DoctorsPage, NotFound, PackagesPage, TreatmentDetail, TreatmentsPage } from './pages/Shared'
import { BranchAbout, BranchGallery, BranchHome, BranchInternational, BranchNews, BranchQuality, BranchServices } from './pages/Branch'
import { BlogPost, CentresPage, HealthHub, International, LocationsPage, OurHospitals, PageView, SitemapPage, SymptomDetail, SymptomsPage } from './pages/Content'
import { BookFlow, SearchPage } from './pages/Flow'
import { DoctorProfile } from './pages/Profile'
import { AwardsPage, ChairmanPage, HistoryPage, TeamPage, VisionPage } from './pages/About'
import { AboutUsPage } from './pages/AboutUs'
import { ConceptsIndex } from './concepts'
import { ClarityHome } from './concepts/Clarity'
import { WarmthHome } from './concepts/Warmth'
import { EditorialHome } from './concepts/Editorial'
import { EditorialLanding } from './concepts/EditorialLanding'
import { DeptClarity } from './concepts/DeptClarity'
import { DeptWarmth } from './concepts/DeptWarmth'
import { DeptEditorial } from './concepts/DeptEditorial'

type Lang = 'en' | 'ml'
const read = (): Lang => { try { return (localStorage.getItem('sr-lang') as Lang) || 'en' } catch { return 'en' } }

function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Glance />
        <WhoWeAre />
        <Pillars />
        <Expertise />
        <Innovation />
        <Education />
        <Leadership />
        <Infrastructure />
        <Initiatives />
        <Network />
        <Milestones />
        <Philosophy />
        <Closing />
        <Contact />
      </main>
    </>
  )
}

/**
 * Route table for site map v2. Paths are normalised first (see router.tsx): v1 URLs redirect,
 * `/kochi/...` becomes `/hospitals/kochi/...`, and branch treatment pages resolve to the master page.
 */
function resolve(path: string, lang: Lang): ReactNode {
  const s = seg(path)
  if (!s.length) return <Home lang={lang} />
  const [a, b, c] = s

  switch (path) {
    case '/concepts': return <ConceptsIndex />
    case '/concepts/clarity': return <ClarityHome />
    case '/concepts/warmth': return <WarmthHome />
    case '/concepts/editorial': return <EditorialLanding />
    case '/concepts/editorial/patient': return <EditorialHome />
    case '/concepts/clarity/department': return <DeptClarity />
    case '/concepts/warmth/department': return <DeptWarmth />
    case '/concepts/editorial/department': return <DeptEditorial />
    case '/hospitals': return <OurHospitals />
    case '/specialities': return <DepartmentsPage />
    case '/treatments': return <TreatmentsPage />
    case '/symptoms': return <SymptomsPage />
    case '/doctors': return <DoctorsPage />
    case '/book': return <BookFlow />
    case '/international': return <International />
    case '/health-hub': return <HealthHub />
    case '/contact': return <ContactPage />
    case '/contact/locations': return <LocationsPage />
    case '/services/health-checks': return <PackagesPage title="Health check packages" />
    case '/international/health-checks': return <PackagesPage aud="International" title="International health checks" intro="Health checks for visitors from abroad, filtered from the same package template." />
    case '/companies/health-checkups': return <PackagesPage aud="Employee" title="Employee health checkups" intro="Packages for employers, filtered from the same package template." />
    case '/specialities/centres-of-excellence': return <CentresPage />
    case '/about': return <AboutUsPage />
    case '/about/history': return <HistoryPage />
    case '/about/chairman': return <ChairmanPage />
    case '/about/vision': return <VisionPage />
    case '/about/leadership': return <TeamPage title="Leadership team" crumb="Leadership team" />
    case '/about/management': return <TeamPage title="Management team" crumb="Management team" />
    case '/about/awards': return <AwardsPage />
    case '/search': return <SearchPage />
    case '/sitemap': return <SitemapPage />
  }
  if (pages[path]) return <PageView path={path} />

  if (a === 'specialities' && b && s.length === 2) return <DepartmentDetail slug={b} />
  if (a === 'treatments' && b && s.length === 2) return <TreatmentDetail slug={b} />
  if (a === 'symptoms' && b && s.length === 2) return <SymptomDetail slug={b} />
  if (a === 'doctors' && b && s.length === 2) return <DoctorProfile slug={b} />
  if (a === 'health-hub') {
    if (b === 'category' && c && s.length === 3) return <HealthHub cat={c} />
    if (b && s.length === 2) return <BlogPost slug={b} />
  }

  // Hospital hubs: /hospitals/kochi, /hospitals/kochi/doctors, ...
  if (a === 'hospitals' && b && hospitals.some((h) => h.id === b)) {
    if (s.length === 2) return <BranchHome id={b} />
    if (s.length === 3) {
      switch (c) {
        case 'about': return <BranchAbout id={b} />
        case 'departments': return <DepartmentsPage branch={b} />
        case 'treatments': return <TreatmentsPage branch={b} />
        case 'doctors': return <DoctorsPage branch={b} />
        case 'services': return <BranchServices id={b} />
        case 'quality': return <BranchQuality id={b} />
        case 'news': return <BranchNews id={b} />
        case 'gallery': return <BranchGallery id={b} />
        case 'international': return <BranchInternational id={b} />
        case 'contact': return <ContactPage branch={b} />
      }
    }
    if (s.length === 4 && c === 'departments') return <DepartmentDetail branch={b} slug={s[3]} />
  }
  return <NotFound />
}

export default function App() {
  const [lang, setLang] = useState<Lang>(read)
  const path = usePath()
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { try { localStorage.setItem('sr-lang', lang) } catch { /* storage unavailable */ } }, [lang])
  const home = path === '/'
  if (path === '/concepts' || path.startsWith('/concepts/')) return resolve(path, lang)
  return (
    <>
      <a
        href="#main"
        onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-bold"
      >Skip to content</a>
      <Nav lang={lang} setLang={setLang} path={path} solidFromStart={!home} />
      {resolve(path, lang)}
      <Footer />
      <MobileBar />
    </>
  )
}
