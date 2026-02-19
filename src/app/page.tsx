import { Hero } from "@/components/home/Hero"
import { Gallery } from "@/components/home/Gallery"
import { Features } from "@/components/home/Features"
import { NewsPreview } from "@/components/home/NewsPreview"
import { CTA } from "@/components/home/CTA"

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <Features />
      <NewsPreview />
      <CTA />
    </>
  )
}
