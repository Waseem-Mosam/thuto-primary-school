import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const images = [
    {
        src: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-4.png",
        alt: "Students learning",
        className: "col-span-1 md:col-span-2 md:row-span-2 aspect-square md:aspect-auto h-64 md:h-full w-full"
    },
    {
        src: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-5.png",
        alt: "Sports day",
        className: "col-span-1 aspect-square"
    },
    {
        src: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-6.png",
        alt: "Art class",
        className: "col-span-1 aspect-square"
    },
    {
        src: "/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-3.png",
        alt: "Library time",
        className: "col-span-1 md:col-span-2 aspect-video md:aspect-[2/1] w-full"
    }
]

export function Gallery() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading text-primary mb-2">
                            Life at Thuto
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            A glimpse into the vibrant daily life of our students.
                        </p>
                    </div>
                    <Link href="/about" className="group flex items-center font-semibold text-secondary hover:text-secondary/80">
                        View More Photos <ArrowUpRight className="ml-1 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto md:auto-rows-[250px]">
                    {images.map((img, idx) => (
                        <div key={idx} className={`relative group overflow-hidden rounded-2xl ${img.className}`}>
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url(${img.src})` }}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-primary/20 transition-colors duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
