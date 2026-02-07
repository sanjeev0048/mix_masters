import React, { useState } from 'react';
import { Check, Upload, ChevronLeft } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';

const RegisterView = ({ preSelectedRole = 'artist', navigateTo }) => {
    const [role, setRole] = useState(preSelectedRole);
    const [step, setStep] = useState(1);

    const switchRole = (newRole) => {
        setRole(newRole);
        setStep(1);
    };

    const handleNext = () => setStep(prev => Math.min(prev + 1, 4));
    const handleBack = () => setStep(prev => Math.max(prev - 1, 1));
    const handleSubmit = () => {
        alert(role === 'artist' ? "Artist Application Submitted! Good Luck." : "You're on the list. Watch your email.");
        navigateTo('home');
    };

    return (
        <div className="pt-40 pb-24 min-h-screen bg-[#050505] flex items-center justify-center">
            <div className="container mx-auto px-6 max-w-3xl relative z-10">
                <SectionHeader title={role === 'artist' ? "The Roster" : "Guest List"} subtitle={role === 'artist' ? "Artist Application" : "Exclusive Access"} center />

                <div className="flex justify-center mb-12 border-b border-white/5 pb-8">
                    <div className="flex gap-12">
                        <button onClick={() => switchRole('artist')} className={`font-['Cinzel'] text-xl transition-all duration-500 ${role === 'artist' ? 'text-[#C5A059]' : 'text-gray-600 hover:text-white'}`}>I am an Artist</button>
                        <button onClick={() => switchRole('patron')} className={`font-['Cinzel'] text-xl transition-all duration-500 ${role === 'patron' ? 'text-[#C5A059]' : 'text-gray-600 hover:text-white'}`}>I am a Patron</button>
                    </div>
                </div>

                {role === 'artist' && (
                    <div className="flex gap-2 mb-16 justify-center">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className={`h-px w-16 transition-all duration-700 ${i <= step ? 'bg-[#C5A059]' : 'bg-white/10'}`} />
                        ))}
                    </div>
                )}

                <div className="bg-[#0a0a0a] border border-white/5 p-12 md:p-16 shadow-2xl relative min-h-[500px] flex flex-col">
                    {role === 'artist' && (
                        <div className="flex-grow animate-fade-in">
                            {step === 1 && (
                                <div className="space-y-12">
                                    <div className="text-center mb-8"><h3 className="font-['Cinzel'] text-2xl text-white">Identity</h3></div>
                                    <div className="group"><input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none" placeholder="FULL NAME" /></div>
                                    <div className="group"><input type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none" placeholder="EMAIL ADDRESS" /></div>
                                    <div className="group"><select className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none [&>option]:bg-black"><option>Select Region</option><option>Singapore</option><option>International</option></select></div>
                                </div>
                            )}
                            {step === 2 && (
                                <div className="space-y-12">
                                    <div className="text-center mb-8"><h3 className="font-['Cinzel'] text-2xl text-white">Persona</h3></div>
                                    <div className="group"><input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none" placeholder="DJ ALIAS" /></div>
                                    <div className="group"><input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none" placeholder="@INSTAGRAM" /></div>
                                </div>
                            )}
                            {step === 3 && (
                                <div className="space-y-12">
                                    <div className="text-center mb-8"><h3 className="font-['Cinzel'] text-2xl text-white">Showcase</h3></div>
                                    <div className="group"><input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none" placeholder="DEMO LINK (SOUNDCLOUD)" /></div>
                                    <div className="group pt-4 border border-dashed border-white/10 p-10 text-center hover:border-[#C5A059] transition-colors cursor-pointer"><Upload className="text-gray-500 mx-auto mb-4" /><span className="font-['Montserrat'] text-[10px] uppercase text-gray-400 tracking-widest">Upload Press Kit</span></div>
                                </div>
                            )}
                            {step === 4 && (
                                <div className="space-y-8 text-center py-8">
                                    <div className="w-20 h-20 border border-[#C5A059] rounded-full flex items-center justify-center mx-auto mb-6"><Check className="text-[#C5A059]" size={32} /></div>
                                    <h3 className="font-['Cinzel'] text-3xl text-white mb-4">Confirm Entry</h3>
                                    <p className="font-['Cormorant_Garamond'] text-xl text-gray-500 italic">"I confirm that I am ready to compete on the global stage."</p>
                                </div>
                            )}
                        </div>
                    )}

                    {role === 'patron' && (
                        <div className="flex-grow flex flex-col justify-center animate-fade-in space-y-12">
                            <div className="text-center">
                                <h3 className="font-['Cinzel'] text-3xl text-white mb-6">Secure Your Place</h3>
                                <p className="font-['Cormorant_Garamond'] text-xl text-gray-500 italic max-w-md mx-auto mb-12">
                                    "Be the first to access tickets, VIP tables, and exclusive event updates for Mix Masters 2026."
                                </p>
                            </div>
                            <div className="space-y-8">
                                <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none text-center" placeholder="YOUR NAME" />
                                <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-white font-['Cinzel'] text-xl focus:border-[#C5A059] outline-none text-center" placeholder="YOUR EMAIL" />
                            </div>
                            <div className="pt-8">
                                <Button variant="gold" className="w-full" onClick={handleSubmit}>Join Waitlist</Button>
                            </div>
                        </div>
                    )}

                    {role === 'artist' && (
                        <div className="flex justify-between items-center mt-16 pt-8 border-t border-white/5">
                            {step > 1 ? (
                                <button onClick={handleBack} className="text-gray-600 hover:text-white uppercase tracking-[0.2em] text-[10px] font-['Montserrat'] flex items-center gap-2 transition-colors">
                                    <ChevronLeft size={12} /> Back
                                </button>
                            ) : <div />}

                            <Button variant="gold" onClick={step < 4 ? handleNext : handleSubmit}>
                                {step === 4 ? 'Submit Application' : 'Next Step'}
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RegisterView;
