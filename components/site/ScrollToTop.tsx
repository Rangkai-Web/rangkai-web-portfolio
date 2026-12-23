"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
        window.history.replaceState(null, "", window.location.pathname)
      }}
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-rangkai-primary dark:bg-orange-600 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:opacity-90 hover:-translate-y-1 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none translate-y-4"
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}
