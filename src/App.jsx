import { useEffect, useState } from 'react'
import { ThinkingOrb } from 'thinking-orbs'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.jsx'
import HeaderNavigationWebsite from "./sections/header-navigation-website/App.jsx"
import "./sections/header-navigation-website/style.css"
import NaturalWebsiteCreation from "./sections/natural-website-creation/App.jsx"
import "./sections/natural-website-creation/style.css"
import BusinessSolutions from "./sections/business-solutions/App.jsx"
import "./sections/business-solutions/style.css"
import MeetAria from "./sections/meet-aria/App.jsx"
import "./sections/meet-aria/style.css"
import WebsiteFoundations from "./sections/website-foundations/App.jsx"
import "./sections/website-foundations/style.css"
import DomainSearch from "./sections/domain-search/App.jsx"
import "./sections/domain-search/style.css"
import AnalyticsAndBusiness from "./sections/analytics-and-business/App.jsx"
import "./sections/analytics-and-business/style.css"
import DailyBusinessOperations from "./sections/daily-business-operations/App.jsx"
import "./sections/daily-business-operations/style.css"
import MarketingAndRepeatVisits from "./sections/marketing-and-repeat-visits/App.jsx"
import "./sections/marketing-and-repeat-visits/style.css"
import ManageFromAnyDevice from "./sections/manage-from-any-device/App.jsx"
import "./sections/manage-from-any-device/style.css"
import CustomerWebsiteShowcase from "./sections/customer-website-showcase/App.jsx"
import "./sections/customer-website-showcase/style.css"
import FinalGetStartedInvitation from "./sections/final-get-started-invitation/App.jsx"
import "./sections/final-get-started-invitation/style.css"
import WebsiteBuilderFaqs from "./sections/website-builder-faqs/App.jsx"
import "./sections/website-builder-faqs/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

function PageLoader({ ready }) {
  const { isAr } = useLanguage()
  return (
    <div className={`site-loader${ready ? ' is-hidden' : ''}`} role="status" aria-live="polite" aria-hidden={ready}>
      <ThinkingOrb state="solving" size={64} theme="light" color="#18181b" />
      <span className="site-loader-label">{isAr ? 'جاري التحميل...' : 'Loading Teqrix...'}</span>
    </div>
  )
}

function AppContent() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const finish = () => {
      if (!cancelled) setReady(true)
    }

    const fontsPromise = document.fonts?.ready ?? Promise.resolve()
    const imgs = Array.from(document.querySelectorAll('img'))
    const imgPromises = imgs.map((img) => {
      if (img.complete) return Promise.resolve()
      return new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true })
        img.addEventListener('error', resolve, { once: true })
      })
    })

    const timeout = setTimeout(finish, 3200)

    Promise.all([fontsPromise, ...imgPromises]).then(() => {
      clearTimeout(timeout)
      requestAnimationFrame(finish)
    })

    return () => {
      cancelled = true
      clearTimeout(timeout)
    }
  }, [])

  return (
    <>
      <PageLoader ready={ready} />
      <div className="header-navigation-website-root"><HeaderNavigationWebsite /></div>
      <div className="natural-website-creation-root"><NaturalWebsiteCreation /></div>
      <div className="business-solutions-root"><BusinessSolutions /></div>
      <div className="meet-aria-root"><MeetAria /></div>
      <div className="website-foundations-root"><WebsiteFoundations /></div>
      <div className="domain-search-root"><DomainSearch /></div>
      <div className="analytics-and-business-root"><AnalyticsAndBusiness /></div>
      <div className="daily-business-operations-root"><DailyBusinessOperations /></div>
      <div className="marketing-and-repeat-visits-root"><MarketingAndRepeatVisits /></div>
      <div className="manage-from-any-device-root"><ManageFromAnyDevice /></div>
      <div className="customer-website-showcase-root"><CustomerWebsiteShowcase /></div>
      <div className="final-get-started-invitation-root"><FinalGetStartedInvitation /></div>
      <div className="website-builder-faqs-root"><WebsiteBuilderFaqs /></div>
      <div className="footer-root"><Footer /></div>
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}
