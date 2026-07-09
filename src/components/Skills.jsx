import { motion } from "framer-motion";

function Skills() {
    // Parent stagger configuration
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.15,
            },
        },
    };

    // Child slide-up animations
    const cardVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 90,
                damping: 18,
            },
        },
    };

    const categories = ["Frontend",
    "Backend",
    "Database",
    "Programming",
    "Tools"];

    const skillCategories = [
        {
            title: "Frontend",
            skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "React.js",
            "Tailwind CSS",
            "Bootstrap"],
            glow: "rgba(255, 255, 255, 0.05)",
            borderColor: "border-t-white/20"
        },
        {
            title: "Backend",
            skills: ["Node.js", "Express.js", "MongoDB", "Javascript", "REST APIs"],
            glow: "rgba(255, 255, 255, 0.05)",
            borderColor: "border-t-white/20"
        },
        {
            title: "Tools & Technologies",
            skills: ["C++",
            "DSA",
            "Git",
            "GitHub",
            "Postman",
            "VS Code",
            "Generative AI"],
            glow: "rgba(255, 255, 255, 0.05)",
            borderColor: "border-t-white/20"
        }
    ];

    return (
        <section 
            id="skills" 
            className="relative w-full bg-[#050505] overflow-hidden flex items-center justify-center py-20 sm:py-28 select-none"
        >
            {/* Ambient Background Gradient Glow Blobs */}
            <div className="absolute top-[25%] left-[-12%] h-[352px] w-[352px] rounded-3xl bg-white/[0.015] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />
            <div className="absolute bottom-[25%] right-[-12%] h-[352px] w-[352px] rounded-3xl bg-white/[0.015] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />

            {/* Content Container */}
            <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8">
                
                {/* SECTION HEADER BLOCK */}
                <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white text-xs sm:text-sm font-semibold tracking-wide mb-4 backdrop-blur-md">
                        MY SKILLS
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 font-sans antialiased subpixel-antialiased">
                        Tech Stack & <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-black">Skills</span>
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm max-w-md">
                        Skilled in Full Stack Web Development, Data Structures & Algorithms, and modern development tools.
                    </p>
                </div>

                {/* HORIZONTAL CATEGORY STRIP */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-16 max-w-2xl mx-auto px-4">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                            <motion.span
                                whileHover={{ scale: 1.05, y: -1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-300 tracking-wide cursor-default px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                            >
                                {cat}
                            </motion.span>
                            {idx < categories.length - 1 && (
                                <span className="text-zinc-700 text-xs select-none" aria-hidden="true">•</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* MAIN GRID LAYOUT */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
                >
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            variants={cardVariants}
                            whileHover={{
                                y: -6,
                                borderColor: "rgba(255, 255, 255, 0.25)",
                                boxShadow: `0 24px 48px -16px ${category.glow}, inset 0 1px 2px rgba(255, 255, 255, 0.1)`,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 95,
                                damping: 15,
                            }}
                            style={{ translateZ: 0 }}
                            className={`relative group overflow-hidden rounded-xl border border-white/[0.06] ${category.borderColor} bg-white/[0.03] backdrop-blur-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_16px_32px_rgba(0,0,0,0.55)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]`}
                            tabIndex="0"
                        >
                            {/* Inner soft glow background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            {/* Card Title */}
                            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-white transition-colors duration-300">
                                {category.title}
                            </h3>

                            {/* Skill Badges Wrapper */}
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, sIdx) => (
                                    <motion.span
                                        key={sIdx}
                                        whileHover={{
                                            scale: 1.08,
                                            y: -2,
                                            borderColor: "rgba(255, 255, 255, 0.4)",
                                            boxShadow: "0 0 16px rgba(255, 255, 255, 0.15)",
                                            color: "#ffffff"
                                        }}
                                        transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                        className="text-[11px] sm:text-xs font-bold text-zinc-400 bg-white/[0.03] border border-white/[0.08] px-4 py-2 rounded-xl uppercase tracking-wider transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white select-text"
                                        tabIndex="0"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

export default Skills;
