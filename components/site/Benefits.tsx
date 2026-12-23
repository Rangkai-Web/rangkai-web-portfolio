import { Badge } from "@/components/ui/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { benefits } from "@/lib/benefits"
import { useState, useEffect } from "react"
import { useLanguage } from "@/components/language-provider"

export function Benefits() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const { language, t } = useLanguage()
  const currentBenefits = benefits[language] || benefits.id

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  // Auto-slide functionality
  useEffect(() => {
    if (!api || currentBenefits.length < 3) {
      return
    }

    const interval = setInterval(() => {
      api.scrollNext()
    }, 3000)

    return () => clearInterval(interval)
  }, [api, currentBenefits.length])

  return (
    <section id="keunggulan" className="w-full bg-white dark:bg-gray-900" aria-label={t('benefits.title')}>
      <div className="container mx-auto max-w-7xl px-8 md:px-24 text-center pb-32">
        <Badge className="text-orange-600 dark:text-orange-400 font-medium bg-orange-100 dark:bg-orange-900/30 mb-4 text-base">{t('benefits.badge')}</Badge>
        <h2 className="text-3xl lg:text-4xl text-gray-900 dark:text-white mb-8">{t('benefits.title')}</h2>

        <div className="relative">
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent className="-ml-2 md:-ml-4 py-0 md:py-10">
              {currentBenefits.map((b, index) => (
                <CarouselItem key={index} className="pb-10 px-2 md:px-4 basis-full md:basis-1/2 xl:basis-1/3">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl border border-white dark:border-gray-700 p-6 shadow-xl hover:-translate-y-2 transition-all duration-300 h-full flex justify-items-start items-center flex-col gap-4">
                    <b.icon className="size-16 text-orange-500 dark:text-orange-400" aria-hidden />
                    <h3 className="font-medium text-2xl dark:text-white">{b.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-base">{b.desc}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700" />
            <CarouselNext className="hidden md:flex bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700" />
          </Carousel>

          {/* Slide Indicators */}
          <div className="flex justify-center">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Slide ${index + 1}`}
                aria-current={index === current - 1 ? "true" : undefined}
                className="p-2"
                onClick={() => api?.scrollTo(index)}
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${index === current - 1 ? "bg-orange-500 dark:bg-orange-400 w-8" : "w-2 bg-gray-300 dark:bg-gray-600"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
