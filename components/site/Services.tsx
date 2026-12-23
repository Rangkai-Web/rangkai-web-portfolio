import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import {
  CheckCircle,
  Users,
  Award,
  Zap,
  Settings,
  Brain,
} from "lucide-react"
import { PACKAGES } from "@/lib/packages"
import { CONTACT, whatsappHref } from "@/lib/site"
import { useState, useEffect } from "react"
import { useLanguage } from "@/components/language-provider"

const Services = () => {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const { language, t } = useLanguage()
  const currentPackages = PACKAGES[language] || PACKAGES.id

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

  return (
    <section id="services" className="scroll-mt-16 bg-[#F7F7F7] dark:bg-gray-900" aria-label={t('services.badge')}>
      <div className="container mx-auto max-w-7xl px-8 md:px-24 py-32">
        <div className="text-center mb-8 md:mb-0">
          <Badge className="text-orange-600 dark:text-orange-400 font-medium bg-orange-100 dark:bg-orange-900/30 mb-4 text-base">{t('services.badge')}</Badge>
          <h2 className="text-3xl lg:text-4xl text-gray-900 dark:text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="relative">
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent className="-ml-2 md:-ml-4 md:py-12">
              {currentPackages.map((pkg, index) => (
                <CarouselItem key={index} className="p-4 md:pr-8 basis-full lg:basis-1/2 xl:basis-1/3">
                  <Card
                    className={`relative rounded-2xl bg-white dark:bg-gray-800 border-0 dark:border-gray-700 md:shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between h-full ${
                      pkg.popular ? "ring-4 ring-orange-500 dark:ring-orange-600" : ""
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute top-0 right-0 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1 text-sm font-medium">
                        {t('services.popular')}
                      </div>
                    )}

                    <div className="flex flex-col">
                      <CardHeader className="pb-4">
                        <div
                          className={`w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center mb-4`}
                        >
                          {index === 0 && <Zap className="w-6 h-6 text-white" />}
                          {index === 1 && <Award className="w-6 h-6 text-white" />}
                          {index === 2 && <Users className="w-6 h-6 text-white" />}
                          {index === 3 && <Settings className="w-6 h-6 text-white" />}
                          {index === 4 && <Brain className="w-6 h-6 text-white" />}
                        </div>
                        <CardTitle className="mb-4 text-lg font-medium px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-500 dark:text-orange-400 w-fit rounded-full">{pkg.name}</CardTitle>
                        <div className="text-3xl text-gray-900 dark:text-white">{pkg.price}</div>
                        <CardDescription className="text-base dark:text-gray-300">{pkg.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <ul className="space-y-3">
                          {pkg.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start space-x-3">
                              <CheckCircle className="w-5 h-5 text-orange-500 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </div>

                    <CardFooter>
                      <Button
                        className={`w-full text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:opacity-90`}
                        onClick={() => {
                          const isId = language === 'id'
                          const text = isId
                            ? `Halo, saya tertarik dengan paket website berikut:\nPaket: ${pkg.name}\nHarga: ${pkg.price}\nDeskripsi: ${pkg.description}`
                            : `Hello, I am interested in the following website package:\nPackage: ${pkg.name}\nPrice: ${pkg.price}\nDescription: ${pkg.description}`
                          const waUrl = whatsappHref(`${text}`)
                          window.open(waUrl, "_blank")
                        }}
                      >
                        {t('services.choosePackage')}
                      </Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700" />
            <CarouselNext className="hidden md:flex bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700" />
          </Carousel>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 md:mt-0">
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

export default Services