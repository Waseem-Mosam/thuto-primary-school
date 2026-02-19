import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-muted text-muted-foreground">
            <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Thuto Primary School</h3>
                        <p className="text-sm">
                            Nurturing minds, building futures. Providing quality education in a warm and welcoming environment.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/admissions" className="hover:text-primary">Admissions</Link></li>
                            <li><Link href="/academics" className="hover:text-primary">Academics</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
                        <ul className="space-y-2 text-sm">
                            <li>123 School Lane</li>
                            <li>Gaborone, Botswana</li>
                            <li>+267 123 4567</li>
                            <li>info@thutoprimary.bw</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Follow Us</h4>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-primary"><Facebook className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-primary"><Instagram className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-primary"><Twitter className="h-5 w-5" /></Link>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Thuto Primary School. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
