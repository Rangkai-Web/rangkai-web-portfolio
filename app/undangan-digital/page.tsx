import type { Metadata } from "next"
import ServicePage from "@/components/site/ServicePage"

const title = "Undangan Digital"
const description = "Jasa undangan digital (undangan website) untuk pernikahan, aqiqah, dan acara lainnya. Banyak pilihan tema, fitur lengkap, kirim ke tamu tanpa batas."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/undangan-digital" },
  openGraph: { title, description, url: "/undangan-digital" },
}

export default function Page() {
  return <ServicePage service="undangan" heading={title} intro={description} />
}
