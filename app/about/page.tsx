import { Button } from "@/components/ui/button";
import { EXPERIENCE, SITE_CONFIG } from "@/lib/data";
import { Download, GraduationCap, Briefcase } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="container py-12 md:py-24 px-4 md:px-6 max-w-4xl mx-auto">
            <div className="space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">About Me</h1>
                        <p className="text-xl text-muted-foreground">
                            AI/ML Researcher & Engineer
                        </p>
                    </div>
                    <Link href="#" className="pointer-events-none opacity-50">
                        {/* Placeholder for resume download - disabled for now as we don't have the file */}
                        <Button>
                            <Download className="mr-2 h-4 w-4" /> Download Resume
                        </Button>
                    </Link>
                </div>

                {/* Summary */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold">Summary</h2>
                    <p className="text-muted-foreground leading-relaxed">
                        AI/ML Researcher with 2+ years of experience in machine learning, deep learning, and MLOps.
                        Proficient in Python, TensorFlow, PyTorch, scikit-learn, and LangChain, with hands-on expertise
                        in natural language processing (NLP), retrieval-augmented generation (RAG), and agentic AI architectures.
                        Skilled in data engineering and optimization using Snowflake, Pinecone, PostgreSQL, and MongoDB.
                        Experienced in MLOps and cloud platforms (AWS, Azure), including CI/CD pipelines, model deployment,
                        containerization (Docker, Kubernetes), and workflow automation.
                    </p>
                </section>

                {/* Experience */}
                <section className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center">
                        <Briefcase className="mr-2 h-6 w-6 text-primary" /> Experience
                    </h2>
                    <div className="space-y-8 border-l-2 border-muted pl-6 ml-3">
                        {EXPERIENCE.map((job, index) => (
                            <div key={index} className="relative">
                                <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                                <div className="space-y-1">
                                    <h3 className="text-xl font-semibold">{job.role}</h3>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <span className="font-medium text-foreground">{job.company}</span>
                                        <span className="mx-2">•</span>
                                        <span>{job.period}</span>
                                    </div>
                                    <p className="text-muted-foreground pt-2">
                                        {job.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center">
                        <GraduationCap className="mr-2 h-6 w-6 text-primary" /> Education
                    </h2>
                    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                        <div className="space-y-1">
                            <h3 className="text-xl font-semibold">BSc(Hons) in Information Technology</h3>
                            <div className="text-primary font-medium">University of Moratuwa</div>
                            <div className="text-sm text-muted-foreground">Jan 2020 – June 2024</div>
                            <p className="text-sm text-muted-foreground pt-2">
                                Coursework: Machine Learning, Artificial Neural Networks, Natural Language Processing, Digital Image Processing, Big Data, Data Mining
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
