import type { Metadata } from "next"
import ServicePage from "@/components/site/ServicePage"

const title = "Jasa Pembuatan Website"
const description = "Jasa pembuatan website profesional untuk bisnis: landing page, company profile, toko online, dan website custom. Responsif, SEO friendly, mulai Rp1.000.000."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jasa-pembuatan-website" },
  openGraph: { title, description, url: "/jasa-pembuatan-website" },
}

export default function Page() {
  return <ServicePage service="website" heading={title} intro={description} />
}
