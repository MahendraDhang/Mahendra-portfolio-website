import { useState } from "react";
import { motion } from "framer-motion";
import { 
    FaEnvelope, 
    FaPhoneAlt, 
    FaMapMarkerAlt, 
    FaGithub, 
    FaLinkedin, 
    FaFilePdf,
    FaPaperPlane 
} from "react-icons/fa";

function Contact() {
    // Stateful contact form data tracking
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [submitStatus, setSubmitStatus] = useState(""); // "", "sending", "success"

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitStatus("sending");
        // Simulate API network latency
        setTimeout(() => {
            setSubmitStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
            // Reset status message after delay
            setTimeout(() => setSubmitStatus(""), 4000);
        }, 1500);
    };

    // Stagger layout parent configuration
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

    // Card entry animation configuration
    const cardVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 90,
                damping: 20,
            },
        },
    };

    // Left column contact details list configuration
    const contactDetails = [
        { 
            icon: <FaEnvelope />, 
            label: "Email", 
            value: "mkpal6263@gmail.com", 
            link: "mailto:mkpal6263@gmail.com",
            glow: "rgba(255, 255, 255, 0.04)",
            color: "text-zinc-400 border-white/[0.06]"
        },
        { 
            icon: <FaPhoneAlt />, 
            label: "Phone", 
            value: "+91-6263961712", 
            link: "tel:+91-6263961712",
            glow: "rgba(255, 255, 255, 0.04)",
            color: "text-zinc-400 border-white/[0.06]"
        },
        { 
            icon: <FaMapMarkerAlt />, 
            label: "Location", 
            value: "Jabalpur, Madhya Pradesh, India",
            link: "https://maps.google.com/?q=Jabalpur,Madhya+Pradesh,India",
            glow: "rgba(255, 255, 255, 0.04)",
            color: "text-zinc-400 border-white/[0.06]"
        },
        {
            icon: <FaGithub />,
            label: "GitHub",
            value: "github.com/MahendraDhang",
            link: "https://github.com/MahendraDhang",
            glow: "rgba(255, 255, 255, 0.03)",
            color: "text-zinc-500 border-white/[0.04]"
        },
        {
            icon: <FaLinkedin />,
            label: "LinkedIn",
            value: "linkedin.com/in/mahendra-dhangar-175808370",
            link: "https://www.linkedin.com/in/mahendra-dhangar-175808370/",
            glow: "rgba(255, 255, 255, 0.04)",
            color: "text-zinc-400 border-white/[0.06]"
        }, 
        { 
            icon: <FaFilePdf />, 
            label: "Resume", 
            value: "Download CV", 
            link: "/resume/Mahendra_Dhangar_resume.pdf",
            download: "Mahendra_Dhangar_resume.pdf",
            glow: "rgba(255, 255, 255, 0.04)",
            color: "text-zinc-400 border-white/[0.06]"
        }
    ];

    return (
        <section 
            id="contact" 
            className="relative w-full bg-[#050505] overflow-hidden flex items-center justify-center py-16 sm:py-24 select-none"
        >
            {/* Minimal Ambient Background Gradient Glow Blobs */}
            <div className="absolute top-[20%] left-[-10%] h-[352px] w-[352px] rounded-3xl bg-white/[0.005] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />
            <div className="absolute bottom-[20%] right-[-10%] h-[352px] w-[352px] rounded-3xl bg-white/[0.005] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />

            {/* Subtle Grid overlay */}
            <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
                style={{
                    backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0)",
                    backgroundSize: "32px 32px",
                }}
                aria-hidden="true"
            />

            {/* Subtle Noise overlay */}
            <div 
                className="absolute inset-0 opacity-[0.015] pointer-events-none -z-10 mix-blend-overlay"
                style={{
                    backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')",
                }}
                aria-hidden="true"
            />

            {/* Content Wrapper */}
            <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8">
                
                {/* SECTION HEADER BLOCK */}
                <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-zinc-400 text-xs font-semibold tracking-wide mb-4 backdrop-blur-md">
                        CONTACT
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 font-sans antialiased subpixel-antialiased">
                        Get In <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-black">Touch</span>
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm max-w-md">
                        Feel free to reach out for project collaborations, internship opportunities, freelance work, or just to connect.
                    </p>
                </div>

                {/* 2-COLUMN MAIN LAYOUT */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch"
                >
                    
                    {/* LEFT COLUMN: Contact Information Cards (5 Cols) */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-6 w-full">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 w-full">
                            {contactDetails.map((detail, idx) => (
                                <motion.a
                                    key={idx}
                                    href={detail.link}
                                    target={detail.link.startsWith("mailto") || detail.link.startsWith("tel") ? undefined : "_blank"}
                                    rel={detail.link.startsWith("mailto") || detail.link.startsWith("tel") ? undefined : "noopener noreferrer"}
                                    download={detail.download}
                                    variants={cardVariants}
                                    whileHover={{
                                        y: -4,
                                        scale: 1.015,
                                        borderColor: "rgba(255, 255, 255, 0.15)",
                                        boxShadow: `0 16px 24px -8px ${detail.glow}, inset 0 1px 2px rgba(255, 255, 255, 0.05)`
                                    }}
                                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                                    style={{ translateZ: 0 }}
                                    className="relative group overflow-hidden rounded-xl border border-white/[0.05] border-t-white/[0.12] bg-white/[0.015] backdrop-blur-3xl p-6 flex items-center gap-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                                >
                                    {/* Inner ambient card background glow */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                    {/* Icon Envelope */}
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.02] border transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${detail.color}`}>
                                        {detail.icon}
                                    </div>

                                    {/* Value Labels */}
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                                            {detail.label}
                                        </span>
                                        <span className="text-sm text-zinc-400 font-medium tracking-wide truncate group-hover:text-white transition-colors duration-300">
                                            {detail.value}
                                        </span>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Premium Contact Form (7 Cols) */}
                    <motion.div 
                        variants={cardVariants}
                        className="lg:col-span-7 w-full relative"
                    >
                        <div className="absolute -inset-4 bg-white/[0.005] rounded-3xl blur-2xl opacity-60 -z-10" aria-hidden="true" />
                        
                        <div className="relative p-6 sm:p-8 rounded-2xl bg-white/[0.015] backdrop-blur-3xl border border-white/[0.05] border-t-white/[0.12] shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_16px_32px_rgba(0,0,0,0.4)] overflow-hidden h-full">
                            <form onSubmit={handleSubmit} className="flex flex-col gap-6 h-full justify-between">
                                
                                {/* Name Input */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="name" className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider pl-1">
                                        Name
                                    </label>
                                    <input 
                                        type="text"
                                        name="name"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        className="w-full bg-[#080808]/60 border border-white/[0.05] rounded-xl px-4 py-4 text-sm text-white placeholder-zinc-700 transition-all duration-300 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/15 focus:bg-[#080808]/90 focus-visible:outline-none"
                                    />
                                </div>

                                {/* Email Input */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider pl-1">
                                        Email
                                    </label>
                                    <input 
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className="w-full bg-[#080808]/60 border border-white/[0.05] rounded-xl px-4 py-4 text-sm text-white placeholder-zinc-700 transition-all duration-300 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/15 focus:bg-[#080808]/90 focus-visible:outline-none"
                                    />
                                </div>

                                {/* Subject Input */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="subject" className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider pl-1">
                                        Subject
                                    </label>
                                    <input 
                                        type="text"
                                        name="subject"
                                        id="subject"
                                        required
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Enter subject"
                                        className="w-full bg-[#080808]/60 border border-white/[0.05] rounded-xl px-4 py-4 text-sm text-white placeholder-zinc-700 transition-all duration-300 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/15 focus:bg-[#080808]/90 focus-visible:outline-none"
                                    />
                                </div>

                                {/* Message Input */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="message" className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider pl-1">
                                        Message
                                    </label>
                                    <textarea 
                                        name="message"
                                        id="message"
                                        required
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Write your message here..."
                                        className="w-full bg-[#080808]/60 border border-white/[0.05] rounded-xl px-4 py-4 text-sm text-white placeholder-zinc-700 resize-none transition-all duration-300 focus:outline-none focus:border-white/30 focus:ring-2 focus:ring-white/15 focus:bg-[#080808]/90 focus-visible:outline-none"
                                    />
                                </div>

                                {/* Submit Trigger & Status Reports */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                                    
                                    {/* Action Button (White Gradient) */}
                                    <motion.button
                                        type="submit"
                                        disabled={submitStatus === "sending"}
                                        whileHover={{ scale: 1.02, y: -1 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-gradient-to-r from-white to-zinc-200 px-6 py-4 font-semibold text-[#050505] shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] w-full sm:w-auto text-center"
                                    >
                                        {submitStatus === "sending" ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-xl animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <FaPaperPlane className="text-xs" />
                                                Send Message →
                                            </>
                                        )}
                                    </motion.button>

                                    {/* Visual Status Notifications */}
                                    {submitStatus === "success" && (
                                        <motion.span 
                                            initial={{ opacity: 0, x: 8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20"
                                        >
                                            Message sent successfully!✅ I'll get back to you soon. 
                                        </motion.span>
                                    )}

                                </div>

                            </form>
                        </div>
                    </motion.div>

                </motion.div>

            </div>
        </section>
    );
}

export default Contact;
