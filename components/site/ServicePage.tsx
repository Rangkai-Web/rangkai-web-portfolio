"use client"

import Navigation from "@/components/site/Navigation"
import Services from "@/components/site/Services"
import DigitalInvitationServices from "@/components/site/DigitalInvitationServices"
import LogoDesign from "@/components/site/logo-design"
import Portfolio from "@/components/site/Portfolio"
import { FAQ } from "@/components/site/Faq"
import Contact from "@/components/site/Contact"
import Footer from "@/components/site/Footer"
import ScrollToTop from "@/components/site/ScrollToTop"

const SECTIONS = {
  website: <><Services /><Portfolio /><FAQ /></>,
  undangan: <DigitalInvitationServices />,
  logo: <LogoDesign />,
}

export default function ServicePage({
  service,
  heading,
  intro,
}: {
  service: keyof typeof SECTIONS
  heading: string
  intro: string
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      <main>
        <header className="container mx-auto max-w-7xl px-8 md:px-24 pt-24 text-center">
          <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 dark:text-white mb-4">{heading}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">{intro}</p>
        </header>
        {SECTIONS[service]}
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
