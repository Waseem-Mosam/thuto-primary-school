import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Trophy, Users, Palette } from "lucide-react"

export default function Academics() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-primary mb-8 text-center">Academics & Student Life</h1>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                    <h2 className="text-2xl font-bold font-heading text-secondary mb-4">Our Curriculum</h2>
                    <p className="text-lg text-muted-foreground mb-6">
                        Thuto Primary School follows the Botswana National Curriculum standards, enriched with modern teaching methodologies.
                        Our focus is on core subjects while integrating essential life skills.
                    </p>
                    <ul className="grid grid-cols-2 gap-4">
                        <li className="flex items-center gap-2 font-medium"><BookOpen className="h-5 w-5 text-primary" /> Mathematics</li>
                        <li className="flex items-center gap-2 font-medium"><BookOpen className="h-5 w-5 text-primary" /> Science</li>
                        <li className="flex items-center gap-2 font-medium"><BookOpen className="h-5 w-5 text-primary" /> English</li>
                        <li className="flex items-center gap-2 font-medium"><BookOpen className="h-5 w-5 text-primary" /> Setswana</li>
                        <li className="flex items-center gap-2 font-medium"><BookOpen className="h-5 w-5 text-primary" /> Social Studies</li>
                        <li className="flex items-center gap-2 font-medium"><BookOpen className="h-5 w-5 text-primary" /> Creative Arts</li>
                    </ul>
                </div>
                <div className="relative h-64 md:h-full min-h-[300px] rounded-xl overflow-hidden shadow-lg">
                    <div className="absolute inset-0 bg-[url('/assets/Gemini_Generated_Image_co4jfrco4jfrco4j-3.png')] bg-cover bg-center"></div>
                </div>
            </div>

            <h2 className="text-3xl font-bold font-heading text-center text-primary mb-8">Beyond the Classroom</h2>
            <div className="grid md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <Trophy className="h-8 w-8 text-accent mb-2" />
                        <CardTitle>Sports</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Football, Netball, Athletics, and Swimming.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <Palette className="h-8 w-8 text-accent mb-2" />
                        <CardTitle>Arts & Culture</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Traditional dance, Choir, Painting, and Drama.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <Users className="h-8 w-8 text-accent mb-2" />
                        <CardTitle>Clubs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Debate, Science Club, Scout, and Girl Guides.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
