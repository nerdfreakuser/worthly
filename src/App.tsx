import { useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Layout } from "./components/Layout"
import { RateProvider } from "./context/RateContext"
import { initAnalytics } from "./lib/firebase"
import { Home } from "./pages/Home"
import { ToolsIndex } from "./pages/ToolsIndex"
import { TrueHourly } from "./pages/tools/TrueHourly"
import { PurchaseConverter } from "./pages/tools/PurchaseConverter"
import { SubscriptionDrain } from "./pages/tools/SubscriptionDrain"
import { SideHustle } from "./pages/tools/SideHustle"
import { RaiseSimulator } from "./pages/tools/RaiseSimulator"
import { FreelanceLab } from "./pages/tools/FreelanceLab"
import { GuidesIndex } from "./pages/GuidesIndex"
import { GuideArticle } from "./pages/GuideArticle"
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"
import { Privacy } from "./pages/Privacy"
import { Terms } from "./pages/Terms"
import { NotFound } from "./pages/NotFound"

export default function App() {
  useEffect(() => {
    void initAnalytics()
  }, [])

  return (
    <RateProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="tools" element={<ToolsIndex />} />
            <Route path="tools/true-hourly" element={<TrueHourly />} />
            <Route path="tools/purchase-converter" element={<PurchaseConverter />} />
            <Route path="tools/subscription-drain" element={<SubscriptionDrain />} />
            <Route path="tools/side-hustle" element={<SideHustle />} />
            <Route path="tools/raise-simulator" element={<RaiseSimulator />} />
            <Route path="tools/freelance-lab" element={<FreelanceLab />} />
            <Route path="guides" element={<GuidesIndex />} />
            <Route path="guides/:slug" element={<GuideArticle />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </RateProvider>
  )
}
