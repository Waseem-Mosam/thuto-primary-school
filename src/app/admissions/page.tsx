import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function Admissions() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-primary mb-6 text-center">Admissions</h1>
            <p className="text-center text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
                We are excited that you are considering Thuto Primary School for your child&apos;s education.
                Here is everything you need to know about our admission process.
            </p>

            <div className="grid gap-12 md:grid-cols-2 mb-16">
                <div>
                    <h2 className="text-2xl font-bold font-heading text-secondary mb-4">How to Apply</h2>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">1</div>
                            <div>
                                <h3 className="font-bold text-lg">Inquire</h3>
                                <p className="text-muted-foreground">Contact us via phone, email, or visit the school to get more information.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">2</div>
                            <div>
                                <h3 className="font-bold text-lg">Submit Application</h3>
                                <p className="text-muted-foreground">Complete the application form and submit it along with required documents.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">3</div>
                            <div>
                                <h3 className="font-bold text-lg">Assessment</h3>
                                <p className="text-muted-foreground">The child may need to undergo a simple assessment to determine placement.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">4</div>
                            <div>
                                <h3 className="font-bold text-lg">Enrollment</h3>
                                <p className="text-muted-foreground">Upon acceptance, pay the deposit to secure the spot.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold font-heading text-secondary mb-4">Requirements</h2>
                    <Card>
                        <CardContent className="pt-6">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-secondary" /> Copy of Birth Certificate</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-secondary" /> Copy of Omang (Parents/Guardians)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-secondary" /> Latest Report Card (if applicable)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-secondary" /> 2 Passport Photos</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-secondary" /> Health Card / Immunization Record</li>
                            </ul>
                        </CardContent>
                    </Card>
                    <div className="mt-8">
                        <h3 className="font-bold text-xl mb-2">School Fees</h3>
                        <p className="text-muted-foreground mb-4">For detailed fee structure for 2026, please download our fee schedule below or contact the bursar.</p>
                        <Button variant="outline" className="w-full sm:w-auto">Download Fee Schedule (PDF)</Button>
                    </div>
                </div>
            </div>

            <div className="bg-accent/10 p-8 rounded-xl text-center">
                <h2 className="text-2xl font-bold font-heading text-foreground mb-4">Have Questions?</h2>
                <p className="mb-6 text-muted-foreground">Our admissions team is here to help guide you through the process.</p>
                <Button asChild size="lg">
                    <Link href="/contact">Contact Admissions Team</Link>
                </Button>
            </div>
        </div>
    )
}
