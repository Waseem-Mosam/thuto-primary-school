import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function About() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-primary mb-8 text-center">About Thuto Primary School</h1>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
                <Card className="bg-primary/5 border-none">
                    <CardHeader>
                        <CardTitle className="text-xl text-primary font-heading">Our Mission</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">To provide a nurturing and inclusive environment where every child is empowered to achieve academic excellence and personal growth.</p>
                    </CardContent>
                </Card>
                <Card className="bg-secondary/10 border-none">
                    <CardHeader>
                        <CardTitle className="text-xl text-secondary font-heading">Our Vision</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">To be a leading primary school in Botswana, recognized for cultivating future leaders with integrity and creativity.</p>
                    </CardContent>
                </Card>
                <Card className="bg-accent/20 border-none">
                    <CardHeader>
                        <CardTitle className="text-xl text-accent-foreground font-heading">Our Values</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside text-muted-foreground">
                            <li>Excellence</li>
                            <li>Integrity</li>
                            <li>Respect</li>
                            <li>Inclusivity</li>
                            <li>Creativity</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-6 max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold font-heading text-secondary">Our Story</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    Founded with a passion for education and a commitment to the community, Thuto Primary School has grown to become a beacon of learning in the region.
                    Our name, "Thuto," means "Education" in Setswana, reflecting our core purpose and dedication to our roots.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    We believe that education goes beyond textbooks. It is about character building, fostering curiosity, and preparing students for the challenges of the modern world.
                </p>
            </div>

            {/* Placeholder for Staff/Head of School Message */}
            <div className="mt-16 bg-muted/30 p-8 rounded-2xl">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Placeholder Image */}
                    <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-md">
                        <img src="/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-2.png" alt="Principal" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold font-heading text-primary mb-2">Message from the Principal</h3>
                        <p className="text-muted-foreground italic mb-4">
                            "At Thuto Primary, we see the potential in every child. We are dedicated to guiding them on their journey of discovery."
                        </p>
                        <p className="font-semibold text-foreground">- Mrs. K. Modise</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
