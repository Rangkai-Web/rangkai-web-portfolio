import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tema Undangan Digital",
  description: "Katalog tema undangan digital Rangkai Web untuk pernikahan, khitan, ulang tahun, dan aqiqah. Pilih tema, isi data acara, langsung bagikan lewat WhatsApp.",
  alternates: { canonical: "/tema-undangan" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
