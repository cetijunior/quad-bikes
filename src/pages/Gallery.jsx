import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaTiktok, FaVideo } from "react-icons/fa";

export default function Gallery() {

    useEffect(() => {
        // 1. Process Instagram
        if (window.instgrm) {
            window.instgrm.Embeds.process();
        }

        // 2. Process TikTok
        // TikTok doesn't have a simple .process() function like Instagram.
        // We have to find their script and re-run it, or reload it.
        const scriptId = "tiktok-embed-script";
        const existingScript = document.getElementById(scriptId);

        if (existingScript) {
            existingScript.remove(); // Remove old script to force a fresh scan
        }

        const script = document.createElement("script");
        script.id = scriptId;
        script.src = "https://www.tiktok.com/embed.js";
        script.async = true;
        document.body.appendChild(script);
    }, []);

    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    // Reusable Wrapper for "Same Height"
    const EmbedCard = ({ children, color }) => (
        <div className={`w-full h-full min-h-[650px] bg-gray-900/80 border border-white/5 rounded-3xl p-4 flex flex-col items-center justify-start relative overflow-hidden transform-gpu transition-all duration-300 hover:border-${color}-500/30`}>
            {children}
        </div>
    );

    return (
        <div className="bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto space-y-24">

                {/* --- INSTAGRAM SECTION --- */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                    <div className="flex items-center justify-center gap-4 mb-10">
                        <FaInstagram className="text-4xl text-pink-500" />
                        <h2 className="text-4xl font-bold italic">Instagram Reels</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                        <EmbedCard color="pink">
                            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DPZAkqKjOAU/" data-instgrm-version="14" style={{ width: '100%', margin: 0 }}></blockquote>
                        </EmbedCard>
                        <EmbedCard color="pink">
                            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DMQjvooNemp/" data-instgrm-version="14" style={{ width: '100%', margin: 0 }}></blockquote>
                        </EmbedCard>
                        <EmbedCard color="pink">
                            <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DJAHEvjNpMv/" data-instgrm-version="14" style={{ width: '100%', margin: 0 }}></blockquote>
                        </EmbedCard>
                    </div>
                </motion.div>

                {/* --- TIKTOK SECTION --- */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
                    <div className="flex items-center justify-center gap-4 mb-10">
                        <FaTiktok className="text-4xl text-cyan-400" />
                        <h2 className="text-4xl font-bold italic">TikTok Feed</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">

                        <EmbedCard color="cyan">
                            <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@motorent_bovilla/video/7528484990670081286" data-video-id="7528484990670081286" style={{ width: '100%' }}>
                                <section></section>
                            </blockquote>
                        </EmbedCard>

                        <EmbedCard color="cyan">
                            <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@motorent_bovilla/video/7535068083363368197" data-video-id="7535068083363368197" style={{ width: '100%' }}>
                                <section></section>
                            </blockquote>
                        </EmbedCard>

                        <EmbedCard color="cyan">
                            <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@motorent_bovilla/video/7491083914488925445" data-video-id="7491083914488925445" style={{ width: '100%' }}>
                                <section></section>
                            </blockquote>
                        </EmbedCard>

                    </div>
                </motion.div>
            </div>
        </div>
    );
}