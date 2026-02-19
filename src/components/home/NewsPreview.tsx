import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const news = [
    {
        title: "Annual Sports Day",
        date: "March 15, 2026",
        excerpt: "Join us for a day of fun and competition at the school grounds."
    },
    {
        title: "Parent-Teacher Meeting",
        date: "April 10, 2026",
        excerpt: "Discussing student progress and upcoming term goals."
    },
    {
        title: "Science Fair Winners",
        date: "February 20, 2026",
        excerpt: "Congratulations to our young scientists for their innovative projects."
    }
]

export function NewsPreview() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-heading text-secondary">Latest News & Events</h2>
                        <p className="mt-2 text-muted-foreground">Keep up to date with what&apos;s happening at Thuto Primary.</p>
                    </div>
                    <Button variant="ghost" asChild className="group">
                        <Link href="/news" className="flex items-center">
                            View All News <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {news.map((item, index) => (
                        <Card key={index} className="flex flex-col shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="text-sm text-primary font-medium flex items-center gap-2 mb-2">
                                    <Calendar className="h-4 w-4" /> {item.date}
                                </div>
                                <CardTitle className="text-xl">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-muted-foreground">{item.excerpt}</p>
                            </CardContent>
                            <CardFooter>
                                <Link href="#" className="text-sm font-medium text-primary hover:underline underline-offset-4">
                                    Read more
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
