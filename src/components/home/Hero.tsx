"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ArrowRight, ChevronRight, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const slides = [
    {
        id: 1,
        image: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j.png",
        title: "Start Their Journey Right",
        subtitle: "A foundation for a lifetime of learning and success.",
        cta: "Apply for 2026",
        link: "/admissions"
    },
    {
        id: 2,
        image: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-2.png",
        title: "Nurturing Every Talent",
        subtitle: "From sports to arts, we help every child discover their passion.",
        cta: "Explore Activities",
        link: "/academics"
    },
    {
        id: 3,
        image: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-3.png",
        title: "A Community of Learners",
        subtitle: "Safe, inclusive, and inspiring environment for all.",
        cta: "Meet Our Team",
        link: "/about"
    }
]

export function Hero() {
    const plugin = React.useRef(
        Autoplay({ delay: 5000, stopOnInteraction: true })
    )

    return (
        <section className="relative w-full overflow-hidden bg-background">
            {/* Decorative blobs */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/10 blur-3xl" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />

            <Carousel
                plugins={[plugin.current]}
                className="w-full"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
            >
                <CarouselContent>
                    {slides.map((slide) => (
                        <CarouselItem key={slide.id}>
                            <div className="relative min-h-[85vh] flex items-center">
                                <div className="absolute inset-0 z-0">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${slide.image})` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent sm:from-background/90 sm:to-transparent/10" />
                                </div>

                                <div className="container relative z-10 px-4 md:px-6">
                                    <div className="max-w-2xl">
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-accent-foreground shadow-sm">
                                                Welcome to Thuto Primary
                                            </span>
                                        </motion.div>

                                        <motion.h1
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: 0.2 }}
                                            className="mb-6 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl font-heading"
                                        >
                                            {slide.title}
                                        </motion.h1>

                                        <motion.p
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: 0.4 }}
                                            className="mb-8 text-xl text-muted-foreground sm:text-2xl"
                                        >
                                            {slide.subtitle}
                                        </motion.p>

                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: 0.6 }}
                                            className="flex flex-wrap gap-4"
                                        >
                                            <Button size="lg" asChild className="text-lg h-14 px-8 rounded-full bg-secondary text-white hover:bg-secondary/90 hover:scale-105 transition-all duration-300 shadow-lg shadow-secondary/25">
                                                <Link href={slide.link}>
                                                    {slide.cta} <ArrowRight className="ml-2 h-5 w-5" />
                                                </Link>
                                            </Button>
                                            <Button size="lg" variant="outline" asChild className="text-lg h-14 px-8 rounded-full border-2 border-primary text-primary hover:bg-primary/5">
                                                <Link href="/contact">Visit Campus</Link>
                                            </Button>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Navigation buttons positioned absolutely */}
                <div className="absolute bottom-12 right-12 flex gap-2 z-20">
                    <CarouselPrevious className="static translate-y-0 h-12 w-12 border-2 border-primary/20 bg-background/50 hover:bg-primary hover:text-white" />
                    <CarouselNext className="static translate-y-0 h-12 w-12 border-2 border-primary/20 bg-background/50 hover:bg-primary hover:text-white" />
                </div>
            </Carousel>
        </section>
    )
}
