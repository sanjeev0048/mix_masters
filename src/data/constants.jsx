import React from 'react';
import {
    Disc,
    Music,
    Zap
} from 'lucide-react';

export const COUNCIL = [
    { id: 1, name: "DJ KAN-i", title: "The Grandmaster", country: "India", image: "http://googleusercontent.com/image_collection/image_retrieval/9927034344411333108", quote: "Precision is the only currency that matters." },
    { id: 2, name: "DJ A.Sen", title: "The Architect", country: "Singapore", image: "http://googleusercontent.com/image_collection/image_retrieval/16150369257796355037", quote: "We are looking for sonic sculptors, not just mixers." },
    { id: 3, name: "Lady Kash", title: "The Visionary", country: "Singapore", image: "http://googleusercontent.com/image_collection/image_retrieval/17944521703102044407", quote: "Command the stage, and the world follows." }
];

export const PARTNERS = [
    { name: "Pioneer DJ", role: "Technical Partner" },
    { name: "Rolls-Royce", role: "Transport Partner" },
    { name: "Sennheiser", role: "Audio Clarity" },
    { name: "Vogue", role: "Media Partner" },
    { name: "Red Bull", role: "Official Energy" },
    { name: "Native Instruments", role: "Software Partner" }
];

export const GALLERY_IMAGES = [
    "http://googleusercontent.com/image_collection/image_retrieval/8410648690035642954",
    "http://googleusercontent.com/image_collection/image_retrieval/17944521703102044407",
    "http://googleusercontent.com/image_collection/image_retrieval/16150369257796355037",
    "http://googleusercontent.com/image_collection/image_retrieval/9927034344411333108",
];

export const FAQS = [
    { q: "When is the competition held?", a: "The Mix Masters Club DJ Competition will be held on 22 May 2026." },
    { q: "Where is the competition taking place?", a: "The event will be hosted at HardRock Cafe, Singapore." },
    { q: "What is Mix Masters Club?", a: "Mix Masters Club is a one-time global DJ competition, bringing together DJs from different countries to compete live on one stage. This is not a recurring tournament or league — it’s a single, high-impact showcase focused purely on DJ skill, creativity, and crowd control." },
    { q: "Is this an international competition?", a: "Yes. DJs participating in Mix Masters Club represent countries including Canada, the United States, Europe, Australia, India, Malaysia, Sri Lanka, and more." },
    { q: "What are the prizes?", a: "A total prize pool of up to SGD 20,000 will be given out. Full details will be announced soon." },
    { q: "How are DJs judged?", a: "DJs are evaluated by a panel of experienced industry professionals, including established DJs and music curators. Judging is based on technical skill, music selection, transitions and flow, creativity, and live crowd engagement." },
    { q: "Who can participate?", a: "Participation is by application or invitation, subject to eligibility criteria set by the organisers. Full details will be announced soon." },
    { q: "What music genres are allowed?", a: "This is primarily a TAMIL DJ battle. The competition focuses on DJ performance quality, not a single genre. DJs are encouraged to showcase their strongest musical identity while respecting the event’s guidelines." },
    { q: "When will more details be released?", a: "Details on competition format, judging criteria, and final DJ line-up will be announced closer to the event date via the official website and social channels." }
];

export const FORMATS = [
    { title: "Open Format", desc: "Blend 3 genres minimum. Versatility is key.", icon: <Disc /> },
    { title: "Turntablism", desc: "Scratch, beat-juggle, tone play. Technical mastery.", icon: <Music /> },
    { title: "Club Mix", desc: "Crowd control, energy flow, seamless transitions.", icon: <Zap /> }
];
