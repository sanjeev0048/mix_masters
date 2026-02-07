import React from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import { FAQS } from '../data/constants.jsx';

const FAQView = () => (
    <div className="pt-40 pb-24 min-h-screen bg-[#050505]">
        <div className="container mx-auto px-6 max-w-3xl">
            <SectionHeader title="Intel" subtitle="Information" center />
            <div className="space-y-px bg-white/5 border border-white/5">
                {FAQS.map((item, i) => (
                    <div key={i} className="bg-[#050505] p-10 hover:bg-[#0a0a0a] transition-colors group cursor-pointer">
                        <h3 className="font-['Cinzel'] text-white text-lg mb-4 flex items-center gap-6">
                            <span className="text-[#C5A059] text-xs font-['Montserrat']">0{i + 1}</span> {item.q}
                        </h3>
                        <p className="font-['Cormorant_Garamond'] text-xl text-gray-500 italic pl-10 opacity-60 group-hover:opacity-100 transition-opacity">{item.a}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default FAQView;
