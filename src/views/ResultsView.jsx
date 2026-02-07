import React from 'react';
import { Trophy } from 'lucide-react';
import Button from '../components/ui/Button';

const ResultsView = ({ navigateTo }) => (
    <div className="pt-40 pb-24 min-h-screen bg-[#050505] flex flex-col items-center justify-center text-center">
        <Trophy size={48} className="text-[#C5A059] mb-8 opacity-80" strokeWidth={1} />
        <h1 className="font-['Cinzel'] text-5xl md:text-7xl text-white mb-8">Results Pending</h1>
        <p className="font-['Montserrat'] text-gray-500 text-[10px] tracking-[0.3em] uppercase mb-16">
            The battle begins May 22, 2026.
        </p>
        <Button variant="secondary" onClick={() => navigateTo('home')}>Return Base</Button>
    </div>
);

export default ResultsView;
