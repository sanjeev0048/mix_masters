import React from 'react';
import { Crown, Ticket } from 'lucide-react';
import FadeIn from '../components/ui/FadeIn';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import { COUNCIL, PARTNERS } from '../data/constants.jsx';

const HomeView = ({ navigateTo }) => (
    <>
        <section className="relative h-screen min-h-[900px] flex items-center justify-center overflow-hidden bg-[#020202]">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 bg-black/60 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />
                <style>
                    {`
              @keyframes slowZoom {
                0% { transform: scale(1); }
                100% { transform: scale(1.15); }
              }
              .animate-slow-zoom {
                animation: slowZoom 20s infinite alternate ease-in-out;
              }
            `}
                </style>
                <img src="http://googleusercontent.com/image_collection/image_retrieval/8410648690035642954" className="w-full h-full object-cover animate-slow-zoom opacity-60 grayscale contrast-125" />
            </div>

            <div className="container mx-auto px-6 relative z-20 flex flex-col items-center">
                <FadeIn delay={200}>
                    <div className="flex flex-col items-center mb-12">
                        <Crown size={24} strokeWidth={1} className="text-[#C5A059] mb-6 opacity-80" />
                        <span className="font-['Montserrat'] text-[10px] text-gray-400 tracking-[0.5em] uppercase">
                            The Inaugural Edition
                        </span>
                    </div>
                </FadeIn>

                <FadeIn delay={500}>
                    <h1 className="text-center mb-12 relative">
                        <span className="block font-['Cinzel'] text-7xl md:text-9xl lg:text-[11rem] text-white tracking-[0.05em] font-medium leading-[0.9] mix-blend-overlay">MIX</span>
                        <span className="block font-['Cinzel'] text-7xl md:text-9xl lg:text-[11rem] text-transparent bg-clip-text bg-gradient-to-b from-[#C5A059] via-[#E5C580] to-[#8a701e] tracking-[0.05em] font-normal leading-[0.9]">MASTERS</span>
                    </h1>
                </FadeIn>

                <FadeIn delay={800}>
                    <p className="font-['Cormorant_Garamond'] text-xl md:text-3xl text-gray-300 italic tracking-wide max-w-xl mx-auto mb-20 text-center leading-relaxed font-light opacity-90">
                        "Where sonic artistry meets <br /> timeless prestige."
                    </p>
                </FadeIn>

                <FadeIn delay={1100}>
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <Button variant="gold" onClick={() => navigateTo('register', 'artist')}>Artist Application</Button>
                        <div
                            className="flex items-center gap-4 group cursor-pointer"
                            onClick={() => navigateTo('register', 'patron')}
                        >
                            <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-[#C5A059] transition-all">
                                <Ticket size={16} className="text-gray-400 group-hover:text-[#C5A059] transition-colors" />
                            </div>
                            <span className="font-['Montserrat'] text-[9px] text-gray-400 uppercase tracking-[0.3em] group-hover:text-white transition-colors">Get Tickets</span>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>

        {/* Countdown */}
        <section className="py-24 bg-[#050505] border-b border-white/5 relative">
            <div className="container mx-auto px-6 text-center">
                <span className="font-['Montserrat'] text-[10px] text-[#C5A059] uppercase tracking-[0.4em] mb-12 block">The Countdown Begins</span>
                <div className="flex justify-center gap-12 md:gap-32 font-['Cinzel'] text-white">
                    <div className="text-center">
                        <span className="text-4xl md:text-6xl block mb-2">124</span>
                        <span className="text-[10px] font-['Montserrat'] text-gray-600 uppercase tracking-[0.2em]">Days</span>
                    </div>
                    <div className="text-center">
                        <span className="text-4xl md:text-6xl block mb-2">08</span>
                        <span className="text-[10px] font-['Montserrat'] text-gray-600 uppercase tracking-[0.2em]">Hours</span>
                    </div>
                    <div className="text-center">
                        <span className="text-4xl md:text-6xl block mb-2">45</span>
                        <span className="text-[10px] font-['Montserrat'] text-gray-600 uppercase tracking-[0.2em]">Minutes</span>
                    </div>
                </div>
            </div>
        </section>

        {/* Vision */}
        <section className="py-40 bg-[#020202] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-24 items-center">
                    <div className="relative group">
                        <div className="absolute inset-0 border border-[#C5A059]/20 translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-6"></div>
                        <img src="http://googleusercontent.com/image_collection/image_retrieval/16150369257796355037" className="w-full h-[600px] object-cover grayscale opacity-70 group-hover:opacity-100 transition-all duration-1000" />
                    </div>
                    <div>
                        <SectionHeader title="A New Era" subtitle="The Vision" />
                        <p className="font-['Cormorant_Garamond'] text-2xl text-gray-300 italic leading-relaxed mb-8">
                            "This is not just another DJ battle. This is a global stage. A convergence of high-fidelity sound, architectural light, and the world's most discerning audience."
                        </p>
                        <p className="font-['Montserrat'] text-gray-500 text-xs leading-loose tracking-wide mb-12 text-justify">
                            For the first time, DJs from across the world will compete under one roof—representing Canada, the United States, Europe, Australia, India, Malaysia, Sri Lanka, and beyond. MixMasters 2026 is built to spotlight skill, originality, crowd control, and musical identity.
                        </p>
                        <Button variant="secondary" onClick={() => navigateTo('about')}>Read The Story</Button>
                    </div>
                </div>
            </div>
        </section>

        {/* Council Teaser */}
        <section className="py-32 bg-[#050505]">
            <div className="container mx-auto px-6 text-center">
                <SectionHeader title="The Council" subtitle="Judged By Legends" center />
                <div className="flex flex-wrap justify-center gap-12 mb-16">
                    {COUNCIL.slice(0, 3).map((judge) => (
                        <div key={judge.id} className="text-center group cursor-pointer" onClick={() => navigateTo('judges')}>
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mx-auto mb-6 border border-white/10 group-hover:border-[#C5A059] transition-all duration-500">
                                <img src={judge.image} className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h4 className="font-['Cinzel'] text-xl text-white group-hover:text-[#C5A059] transition-colors">{judge.name}</h4>
                            <p className="font-['Montserrat'] text-[9px] text-gray-500 uppercase tracking-widest mt-2">{judge.title}</p>
                        </div>
                    ))}
                </div>
                <Button variant="secondary" onClick={() => navigateTo('judges')}>Meet The Full Jury</Button>
            </div>
        </section>

        {/* Partners */}
        <section className="py-16 bg-[#020202] border-t border-white/5">
            <div className="container mx-auto px-6 overflow-hidden">
                <div className="flex justify-between items-center opacity-40 hover:opacity-100 transition-opacity duration-700">
                    {PARTNERS.slice(0, 4).map((p, i) => (
                        <span key={i} className="font-['Montserrat'] text-sm md:text-lg text-white uppercase tracking-[0.3em]">
                            {p.name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    </>
);

export default HomeView;
