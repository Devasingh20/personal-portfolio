import { ArrowUpRight } from "lucide-react";
import {
    FaGithub,
} from "react-icons/fa";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
    {
        title: "ResumeIQ - AI Resume Analyzer",
        description:
            "An AI-powered resume analysis platform that evaluates resumes using Google Gemini AI, generates ATS scores, identifies key skills, highlights strengths and weaknesses, and provides personalized recommendations to improve job readiness.",
        image: "/projects/resumeiq.png",
        tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "Gemini AI"],
        link: "https://resume-analyzer-0xge.onrender.com/index.html",
        github: "https://github.com/Devasingh20/Resume-analyzer",
    },
    {
        title: "SkillVerse - AI-Assisted Learning Platform",
        description:
            "An AI-assisted learning platform that provides students with academic notes, semester-wise study materials, and skill-based courses. Features include degree and branch-wise content organization, PDF downloads, reading mode, an AI chatbot, newsletter subscriptions, and user authentication.",
        image: "/projects/skillverse.png",
        tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "Gemini AI"],
        link: "https://devasingh20.github.io/skillverse/",
        github: "https://github.com/Devasingh20/skillverse",
    },
    // {
    //     title: "AI Writing Assistant",
    //     description:
    //         "An intelligent writing tool powered by GPT-4, helping users create better content faster.",
    //     image: "/projects/project3.png",
    //     tags: ["React", "OpenAI", "Python", "FastAPI"],
    //     link: "#",
    //     github: "#",
    // },
    // {
    //     title: "Project Management Tool",
    //     description:
    //         "A collaborative workspace for teams with real-time updates, task tracking, and integrations.",
    //     image: "/projects/project4.png",
    //     tags: ["Next.js", "Socket.io", "MongoDB", "Redis"],
    //     link: "#",
    //     github: "#",
    // },
];

export const Projects = () => {
    return (
        <section id="projects" className="py-32 relative overflow-hidden">
            {/* Bg glows */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center mx-auto max-w-3xl mb-16">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
                        Featured Work
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                        Projects that
                        <span className="font-serif italic font-normal text-white">
                            {" "}
                            make an impact.
                        </span>
                    </h2>
                    <p className="text-muted-foreground animate-fade-in animation-delay-200">
                        A selection of my recent work, from complex web applications to
                        innovative tools that solve real-world problems.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <div
                            key={project.title}
                            className="group glass rounded-2xl overflow-hidden animate-fade-in"
                            style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                        >
                            {/* Image: tap to open the live demo */}
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block overflow-hidden aspect-video"
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </a>

                            {/* Content */}
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-3 pt-2">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20"
                                    >
                                        Live demo <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-medium hover:border-primary/50"
                                    >
                                        <FaGithub className="w-4 h-4" /> GitHub
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All CTA */}
                <div className="text-center mt-12 animate-fade-in animation-delay-500">
                    <a
                        href="https://github.com/Devasingh20"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <AnimatedBorderButton>
                            View All Projects
                            <ArrowUpRight className="w-5 h-5" />
                        </AnimatedBorderButton>
                    </a>
                </div>
            </div>
        </section>
    );
};