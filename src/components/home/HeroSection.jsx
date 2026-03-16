import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import heroImage from "/rides/I6.jpg";
import { ChevronRight, Calendar, ArrowRight } from "lucide-react";
import { FaInstagram, FaTiktok } from "react-icons/fa";

export default function HeroSection() {
    useEffect(() => {
        // 1. Process Instagram
        if (window.instgrm) {
            window.instgrm.Embeds.process();
        }

        // 2. Process TikTok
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

    const EmbedCard = ({ children, color }) => (
        <div className={`w-full h-full min-h-[550px] bg-gray-900/80 border border-white/10 rounded-3xl p-4 flex flex-col items-center justify-start relative overflow-hidden shadow-2xl transform-gpu transition-all duration-300 hover:border-${color}-500/50 hover:shadow-${color}-500/20`}>
            {children}
        </div>
    );

    return (
        <section className="relative bg-black text-white overflow-hidden">
            {/* Background with parallax effect */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImage}
                    className="w-full h-full object-cover opacity-40"
                    alt="ATV tour background"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 container mx-auto mt-8 px-4 py-16 md:py-24">
                <div className="max-w-5xl mx-auto">
                    {/* Hero Title with animated text */}
                    <div className="text-center mb-8">
                        <h1 className="text-5xl md:text-7xl font-black mb-2 animate-fade-in">
                            Moto Rent <span className="text-cyan-400">Bovilla</span>
                        </h1>
                        <div className="h-1 w-24 md:w-32 bg-cyan-500 mx-auto mb-4 rounded-full"></div>
                        <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                            ATV Tours Through Bovilla's Wildest Trails.
                            <span className="block text-cyan-300 font-medium mt-1">Adrenaline, views, and mud included.</span>
                        </p>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center mb-16">
                        <Link to="/contact" className="group">
                            <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-4 md:px-10 rounded-full text-lg shadow-xl transition-all duration-300 flex items-center gap-2 group-hover:gap-3">
                                <Calendar size={20} />
                                <span>Book Your Ride</span>
                                <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </Link>
                    </div>

                    {/* Social Media Embeds Section */}
                    <div className="mb-16">
                        <div className="flex flex-col md:flex-row justify-between items-center mb-8 px-2 gap-6 md:gap-4">
                            <div className="text-center md:text-left">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center md:justify-start gap-3">
                                    Join the Community
                                </h2>
                                <p className="text-gray-300 mt-2 text-lg">See our wildest adventures and latest action directly from the trails.</p>
                            </div>
                            
                            <div className="flex gap-4">
                                <a href="https://www.instagram.com/motorent_bovilla/" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-5 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-pink-500/25">
                                    <FaInstagram size={20} />
                                    <span>Instagram</span>
                                </a>
                                <a href="https://www.tiktok.com/@motorent_bovilla" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gray-900 border border-gray-700 hover:border-[#00f2fe] text-white px-5 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-[#00f2fe]/25">
                                    <FaTiktok size={20} className="text-[#ff0050]" />
                                    <span>TikTok</span>
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                            {/* Instagram Embed */}
                            <EmbedCard color="pink">
                                <div className="absolute top-4 left-6 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-pink-500/30">
                                    <FaInstagram className="text-pink-500" />
                                    <span className="text-sm font-semibold text-white">Latest Reel</span>
                                </div>
                                <div className="w-full pt-12 flex-1">
                                    <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DPZAkqKjOAU/" data-instgrm-version="14" style={{ width: '100%', margin: 0 }}></blockquote>
                                </div>
                            </EmbedCard>

                            {/* TikTok Embed */}
                            <EmbedCard color="cyan">
                                <div className="absolute top-4 left-6 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-cyan-500/30">
                                    <FaTiktok className="text-cyan-400" />
                                    <span className="text-sm font-semibold text-white">Trending on TikTok</span>
                                </div>
                                <div className="w-full pt-12 flex-1">
                                    <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@motorent_bovilla/video/7528484990670081286" data-video-id="7528484990670081286" style={{ width: '100%' }}>
                                        <section></section>
                                    </blockquote>
                                </div>
                            </EmbedCard>
                        </div>

                        <div className="mt-12 flex justify-center">
                            <Link to="/gallery" className="group">
                                <button className="bg-transparent border border-cyan-500 hover:bg-cyan-500/10 text-cyan-400 font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2">
                                    <span>Explore Full Gallery</span>
                                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}