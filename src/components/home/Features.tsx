import { BookOpen, Users, ShieldCheck, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
    {
        title: "Experienced Educators",
        description: "Our dedicated team of qualified teachers are passionate about nurturing young minds.",
        icon: Users,
        color: "bg-blue-100 text-blue-600",
        borderColor: "border-blue-200"
    },
    {
        title: "Modern Curriculum",
        description: "A balanced curriculum integrating technology, arts, and core academics for holistic growth.",
        icon: BookOpen,
        color: "bg-yellow-100 text-yellow-600",
        borderColor: "border-yellow-200"
    },
    {
        title: "Safe Environment",
        description: "Your child's safety is our priority, with secure facilities and caring staff.",
        icon: ShieldCheck,
        color: "bg-green-100 text-green-600",
        borderColor: "border-green-200"
    },
    {
        title: "Holistic Development",
        description: "Emphasis on sports, arts, and character building alongside academic excellence.",
        icon: Trophy,
        color: "bg-purple-100 text-purple-600",
        borderColor: "border-purple-200"
    },
]

export function Features() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                        Why Parents Trust Us
                    </span>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading text-primary">
                        Excellence in Every Aspect
                    </h2>
                    <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-lg">
                        We are committed to providing the best foundation for your child&apos;s education journey.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className={`border-2 ${feature.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card`}>
                            <CardHeader>
                                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                                    <feature.icon className="h-7 w-7" />
                                </div>
                                <CardTitle className="text-xl font-bold text-foreground">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
