import type { Metadata } from "next"
import ServicePage from "@/components/site/ServicePage"

const title = "Jasa Desain Logo"
const description = "Jasa desain logo profesional untuk brand dan usaha Anda. Desain original, revisi, dan file siap pakai untuk cetak maupun digital."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jasa-desain-logo" },
  openGraph: { title, description, url: "/jasa-desain-logo" },
}

export default function Page() {
  return <ServicePage service="logo" heading={title} intro={description} />
}
