import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTA() {
    return (
        <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading mb-6">
                    Ready to Join the Thuto Family?
                </h2>
                <p className="mx-auto max-w-[600px] text-primary-foreground/90 md:text-xl mb-8">
                    Admissions for the 2026 academic year are now open. Secure your child&apos;s place today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" variant="secondary" asChild className="text-lg h-12 px-8 hover:bg-secondary/90 text-secondary-foreground">
                        <Link href="/admissions">Apply Now</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="text-lg h-12 px-8 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                        <Link href="/contact">Contact Us</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
