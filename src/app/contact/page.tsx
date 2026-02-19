import { ContactForm } from "@/components/contact/ContactForm"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function Contact() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-primary mb-8 text-center">Contact Us</h1>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold font-heading text-secondary mb-6">Get in Touch</h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            We are here to answer any questions you may have about our school, admissions, or curriculum. Reach out to us and we&apos;ll respond as soon as we can.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Visit Us</h3>
                                <p className="text-muted-foreground">123 School Lane, Plot 456<br />Gaborone, Botswana</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Call Us</h3>
                                <p className="text-muted-foreground">+267 123 4567</p>
                                <p className="text-muted-foreground">+267 71 234 567 (Mobile)</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Mail className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Email Us</h3>
                                <p className="text-muted-foreground">info@thutoprimary.bw</p>
                                <p className="text-muted-foreground">admissions@thutoprimary.bw</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Clock className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Office Hours</h3>
                                <p className="text-muted-foreground">Monday - Friday: 7:30 AM - 4:30 PM</p>
                                <p className="text-muted-foreground">Weekends: Closed</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <ContactForm />
                </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-16 w-full h-80 bg-muted rounded-xl flex items-center justify-center relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-[url('/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-6.png')] bg-cover bg-center opacity-40 mix-blend-multiply"></div>
                <p className="relative bg-background/80 px-4 py-2 rounded-lg font-medium shadow-sm">Google Maps Integration would go here</p>
            </div>
        </div>
    )
}
