"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import Image from "next/image"
import { PORTOFOLIO } from "@/lib/portofolio"
import { useLanguage } from "@/components/language-provider"
import { ExternalLink, ChevronDown } from "lucide-react"

const PAGE_SIZE = 6

function PortfolioImage({ src, alt }: { src: any; alt: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <>
      {!loaded && <Skeleton className="absolute inset-0 rounded-none bg-gray-200 dark:bg-gray-600" />}
      <Image
        src={src}
        alt={alt}
        width={400}
        height={300}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`w-full h-72 group-hover:scale-110 transition-all duration-300 object-contain object-center ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  )
}

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: any; alt: string; name?: string; description?: string } | null>(null)
  const { language, t } = useLanguage()
  const currentPortfolios = PORTOFOLIO[language] || PORTOFOLIO.id
  const [visible, setVisible] = useState(PAGE_SIZE)

  return (
    <section id="portfolio" className="scroll-mt-16 bg-white dark:bg-gray-900" aria-label={t('portfolio.badge')}>
      <div className="container mx-auto max-w-7xl px-8 md:px-24 py-32">
        <div className="text-center mb-8">
          <Badge className="text-orange-600 dark:text-orange-400 font-medium bg-orange-100 dark:bg-orange-900/30 mb-4 text-base">{t('portfolio.badge')}</Badge>
          <h2 className="text-3xl lg:text-4xl text-gray-900 dark:text-white mb-4">{t('portfolio.title')}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {currentPortfolios.map((item, index) => (
            <Card key={index} className={`bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl group overflow-hidden shadow-2xl hover:-translate-y-2 transition-all duration-300 ${index >= visible ? "hidden" : ""}`}>
              <div className="bg-white dark:bg-gray-700 relative overflow-hidden">
                <div 
                  className="relative cursor-pointer"
                  onClick={() => {
                    if (item.link) {
                      window.open(item.link, "_blank", "noopener,noreferrer")
                    } else {
                      setSelectedImage({ src: item.image, alt: item.name, name: item.name, description: item.description })
                    }
                  }}
                >
                  <PortfolioImage src={item.image} alt={item.name} />
                  {item.link && (
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <div className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white p-3 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute bottom-4 left-4 right-4 pointer-events-auto">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="bg-white/20 text-white">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl font-medium dark:text-white">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-orange-500 transition-colors flex items-center gap-1.5 w-fit"
                    >
                      {item.name}
                      <ExternalLink className="w-4 h-4 inline" />
                    </a>
                  ) : (
                    item.name
                  )}
                </CardTitle>
                <Badge variant="default" className="w-fit bg-gradient-to-r from-orange-500 to-amber-500 dark:from-orange-600 dark:to-amber-600 text-white">
                  {item.type}
                </Badge>
              </CardHeader>

              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {visible < currentPortfolios.length && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="border-orange-500 text-orange-600 hover:text-white hover:bg-orange-500 dark:border-orange-400 dark:text-orange-400"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
            >
              {t('portfolio.loadMore')} ({currentPortfolios.length - visible})
              <ChevronDown className="ml-2 w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-5xl w-full p-0 bg-transparent border-0">
          {selectedImage && (
            <>
              <DialogTitle className="sr-only">{selectedImage.name || selectedImage.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                {selectedImage.description || `Portfolio ${selectedImage.alt}`}
              </DialogDescription>
              <div className="relative w-full h-auto max-h-[90vh] flex items-center justify-center">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  width={1200}
                  height={800}
                  className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                  priority
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default Portfolio