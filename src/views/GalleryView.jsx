import React from 'react';
import { Instagram } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { GALLERY_IMAGES } from '../data/constants.jsx';

const GalleryView = () => (
    <div className="pt-40 pb-24 min-h-screen bg-[#020202]">
        <div className="container mx-auto px-6">
            <SectionHeader title="The Archive" subtitle="Visual History" center />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {GALLERY_IMAGES.map((img, i) => (
                    <div key={i} className="relative h-[600px] overflow-hidden group">
                        <img src={img} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-[2000ms] ease-out" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                            <div className="w-20 h-20 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                                <Instagram className="text-white" size={24} strokeWidth={1} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default GalleryView;
