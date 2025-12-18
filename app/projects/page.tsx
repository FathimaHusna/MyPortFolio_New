import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PROJECTS } from "@/lib/data";
import Link from "next/link";

export default function ProjectsPage() {
    return (
        <div className="container py-12 md:py-24 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">All Projects</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    A comprehensive list of my work in AI, ML, and Software Engineering.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((project) => (
                    <Card key={project.slug} className="h-full flex flex-col hover:border-primary/50 transition-colors">
                        <CardHeader>
                            <CardTitle>{project.title}</CardTitle>
                            <CardDescription>{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                    <span key={t} className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Link href={`/projects/${project.slug}`} className="w-full">
                                <Button className="w-full" variant="secondary">
                                    View Details
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
