import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import BackToTop from '../common/BackToTop.jsx'
import ChatbotWidget from '../common/ChatbotWidget.jsx'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
      <ChatbotWidget />
    </div>
  )
}
