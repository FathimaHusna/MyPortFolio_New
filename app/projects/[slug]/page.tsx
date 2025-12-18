import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/lib/data";
import { ArrowLeft, Github, ExternalLink, BarChart3, Layers, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Generate static params for all projects
export async function generateStaticParams() {
    return PROJECTS.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = PROJECTS.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="container py-12 md:py-24 px-4 md:px-6 max-w-4xl mx-auto">
            <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
            </Link>

            <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">{project.title}</h1>
                    <p className="text-xl text-muted-foreground">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                            <span key={t} className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-primary/10 text-primary">
                                {t}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-4 pt-4">
                        <Link href={project.github} target="_blank">
                            <Button>
                                <Github className="mr-2 h-4 w-4" /> View Code
                            </Button>
                        </Link>
                        {project.demo !== "#" && (
                            <Link href={project.demo} target="_blank">
                                <Button variant="outline">
                                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Model Card Style Layout */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Problem & Solution */}
                    <div className="space-y-6 md:col-span-2">
                        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                            <h3 className="text-lg font-semibold mb-4 flex items-center">
                                <Layers className="mr-2 h-5 w-5 text-primary" /> Problem & Solution
                            </h3>
                            <div className="space-y-4 text-muted-foreground">
                                <div>
                                    <strong className="text-foreground">The Challenge:</strong> {project.details.problem}
                                </div>
                                <div>
                                    <strong className="text-foreground">The Approach:</strong> {project.details.solution}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Key Features */}
                    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center">
                            <BarChart3 className="mr-2 h-5 w-5 text-primary" /> Key Features
                        </h3>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {project.details.features.map((feature, i) => (
                                <li key={i}>{feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Metrics / Performance */}
                    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center">
                            <AlertTriangle className="mr-2 h-5 w-5 text-primary" /> Performance Metrics
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {Object.entries(project.details.metrics).map(([key, value]) => (
                                <div key={key} className="flex flex-col">
                                    <span className="text-xs uppercase text-muted-foreground font-medium">{key.replace('_', ' ')}</span>
                                    <span className="text-2xl font-bold text-foreground">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Architecture Placeholder */}
                <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground bg-muted/20">
                    <p className="text-sm">System Architecture Diagram Placeholder</p>
                    <p className="text-xs mt-2">(Architecture diagrams would be placed here)</p>
                </div>
            </div>
        </div>
    );
}
