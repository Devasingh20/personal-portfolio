
import {
    Code2,
    Server,
    Database,
    Cloud,
    Code,
    GraduationCap,
    TestTube2,
    Terminal,
    Cpu,
} from "lucide-react";

const skillCategories = [
    {
        title: "Frontend Development",
        icon: Code2,
        skills: [
            "HTML",
            "CSS",
            "React",
            "TypeScript (Basic)",
            "Tailwind CSS",
        ],
    },
    {
        title: "Backend Development",
        icon: Server,
        skills: [
            "Node.js",
            "Express.js",
        ],
    },
    {
        title: "Databases",
        icon: Database,
        skills: [
            "MongoDB",
            "SQL Server",
        ],
    },
    {
        title: "Programming Languages",
        icon: Code,
        skills: [
            "Java (DSA)",
            "JavaScript",
        ],
    },
    {
        title: "Cloud & DevOps",
        icon: Cloud,
        skills: [
            "AWS (Basic)",
            "Git",
            "GitHub Actions",
        ],
    },
    {
        title: "Testing & Tools",
        icon: TestTube2,
        skills: [
            "Vitest",
            "VS Code",
            "Postman",
        ],
    },
];

export const About = () => {
    return (
        <section id="about" className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                {/* Section Heading */}
                <div className="mb-16 animate-fade-in">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                        Get To Know Me
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mt-4 text-secondary-foreground">
                        About <span className="text-primary">Me.</span>
                    </h2>

                    <p className="text-muted-foreground mt-4 max-w-2xl">
                        A little introduction to my journey, education,
                        technical interests, and the technologies I work with.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">

                    {/* LEFT COLUMN - PERSONAL INFORMATION */}
                    <div className="space-y-8">

                        <div className="glass rounded-2xl p-6 md:p-8 glow-border animate-fade-in">

                            <div className="flex items-center gap-3 mb-6">
                                <Terminal className="w-6 h-6 text-primary" />
                                <h3 className="text-xl font-semibold">
                                    Who Am I?
                                </h3>
                            </div>

                            <div className="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    Hi, I'm <span className="text-primary font-semibold">
                                        Deva Singh
                                    </span>, a Computer Science and Engineering
                                    student at J.C. Bose University of Science
                                    and Technology, YMCA, Faridabad.
                                </p>

                                <p>
                                    I'm passionate about software development,
                                    particularly building modern web applications
                                    and exploring how technology can solve
                                    real-world problems. I enjoy working with
                                    React and backend technologies to turn
                                    ideas into functional applications.
                                </p>

                                <p>
                                    Alongside web development, I practice
                                    Data Structures and Algorithms using Java
                                    to strengthen my problem-solving and
                                    logical thinking abilities.
                                </p>

                                <p>
                                    I'm continuously learning, experimenting
                                    with new technologies, and working towards
                                    becoming a skilled software developer.
                                    Outside technology, I enjoy badminton,
                                    listening to music, and reading novels.
                                </p>
                            </div>
                        </div>

                        {/* EDUCATION CARD */}
                        <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-200">

                            <div className="flex items-center gap-3 mb-5">
                                <GraduationCap className="w-6 h-6 text-primary" />
                                <h3 className="text-xl font-semibold">
                                    Education
                                </h3>
                            </div>

                            <h4 className="text-lg font-semibold text-foreground">
                                B.Tech - Computer Science & Engineering
                            </h4>

                            <p className="text-muted-foreground text-sm mt-2">
                                J.C. Bose University of Science and Technology,
                                YMCA, Faridabad
                            </p>

                            <div className="flex flex-wrap items-center gap-4 mt-5">

                                <div className="bg-primary/10 rounded-xl px-4 py-3">
                                    <p className="text-xs text-muted-foreground">
                                        CGPA
                                    </p>
                                    <p className="text-2xl font-bold text-primary">
                                        7.54
                                        <span className="text-sm text-muted-foreground">
                                            /10
                                        </span>
                                    </p>
                                </div>

                                <div className="bg-primary/10 rounded-xl px-4 py-3">
                                    <p className="text-xs text-muted-foreground">
                                        Graduation
                                    </p>
                                    <p className="text-xl font-bold text-primary">
                                        2027
                                    </p>
                                </div>

                            </div>
                        </div>

                        {/* PERSONAL INTERESTS */}
                        <div className="glass rounded-2xl p-6 animate-fade-in animation-delay-300">

                            <div className="flex items-center gap-3 mb-4">
                                <Cpu className="w-6 h-6 text-primary" />
                                <h3 className="text-lg font-semibold">
                                    Beyond Coding
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {[
                                    "Badminton",
                                    "Music",
                                    "Reading Novels",
                                    "Exploring Technology",
                                ].map((interest) => (
                                    <span
                                        key={interest}
                                        className="px-4 py-2 rounded-full glass text-sm text-muted-foreground"
                                    >
                                        {interest}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN - TECHNICAL SKILLS */}
                                
                    <div className="space-y-6">

                        <div className="animate-fade-in animation-delay-100">
                            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                                My Technical Expertise
                            </span>

                            <h3 className="text-3xl font-bold mt-3">
                                Technologies & <span className="text-primary">
                                    Skills
                                </span>
                            </h3>

                            <p className="text-muted-foreground mt-3">
                                Technologies and tools I've learned and used
                                while building projects and improving my
                                development skills.
                            </p>
                        </div>

                        {/* SKILL CATEGORY CARDS */}
                        <div className="grid sm:grid-cols-2 gap-5">

                            {skillCategories.map((category, idx) => (
                                <div
                                    key={category.title}
                                    className="
                    group glass rounded-2xl p-5
                    border border-transparent
                    hover:border-primary/50
                    hover:bg-primary/5
                    hover:shadow-[0_0_25px_rgba(0,0,0,0.15)]
                    hover:-translate-y-2
                    transition-all duration-300 ease-out
                    animate-fade-in
                "
                                    style={{
                                        animationDelay: `${(idx + 1) * 100}ms`,
                                    }}
                                >

                                    {/* CATEGORY TITLE + ICON */}
                                    <div className="flex items-center gap-3 mb-5">

                                        <div className="
                        w-10 h-10 rounded-xl
                        bg-primary/10
                        flex items-center justify-center
                        group-hover:bg-primary/20
                        group-hover:scale-110
                        transition-all duration-300
                    ">
                                            <category.icon className="
                            w-5 h-5 text-primary
                            group-hover:scale-110
                            transition-transform duration-300
                        " />
                                        </div>

                                        <h4 className="
                        font-semibold text-sm
                        group-hover:text-primary
                        transition-colors duration-300
                    ">
                                            {category.title}
                                        </h4>

                                    </div>

                                    {/* SKILLS */}
                                    <div className="flex flex-wrap gap-2">

                                        {category.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="
                                px-3 py-2 rounded-lg
                                bg-primary/5
                                border border-primary/10
                                text-xs text-muted-foreground
                                group-hover:border-primary/30
                                group-hover:text-primary
                                transition-all duration-300
                            "
                                            >
                                                {skill}
                                            </span>
                                        ))}

                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* LEARNING NOTE */}
                        <div className="
        group glass rounded-2xl p-5
        flex items-start gap-4
        border border-transparent
        hover:border-primary/40
        hover:bg-primary/5
        hover:-translate-y-1
        transition-all duration-300
        animate-fade-in animation-delay-500
    ">

                            <div className="
            w-10 h-10 shrink-0 rounded-xl
            bg-primary/10
            flex items-center justify-center
            group-hover:bg-primary/20
            transition-all duration-300
        ">
                                <Code2 className="w-5 h-5 text-primary" />
                            </div>

                            <div>
                                <h4 className="
                font-semibold mb-1
                group-hover:text-primary
                transition-colors duration-300
            ">
                                    Always Learning
                                </h4>

                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Continuously improving my technical
                                    foundation, exploring emerging
                                    technologies, and building projects
                                    to turn knowledge into practical skills.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};
