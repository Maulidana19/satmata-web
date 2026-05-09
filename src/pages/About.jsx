import { Link } from 'react-router-dom';
import LiquidEther from '../components/LiquidEther';
import BentoGridDemo from '../components/bento-grid-demo';
import { InfiniteMovingCards } from "../components/ui/infinite-moving-cards";
import { AnimatedTooltip } from "../components/ui/animated-tooltip";

const DummyContent = () => {
  return (
    <>
      <div className="bg-[#030303] p-8 md:p-14 rounded-3xl mb-4">
        <p className="text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
          <span className="font-bold text-neutral-100">
            A secure environment is built on robust foundations.
          </span>{" "}
          Keep a journal, monitor access logs in real time, and maintain total control over laboratory assets. Scalable, fast, and integrated.
        </p>
      </div>
    </>
  );
};

const data = [
  { category: "Security", title: "Automated Access Control.", src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=3556&auto=format&fit=crop", content: <DummyContent /> },
  { category: "Laboratory", title: "Real-time logging & tracking.", src: "https://images.unsplash.com/photo-1531554694128-c4c6665f59c2?q=80&w=3387&auto=format&fit=crop", content: <DummyContent /> },
  { category: "Integrations", title: "Connect via mobile.", src: "https://images.unsplash.com/photo-1713869791518-a770879e60dc?q=80&w=2333&auto=format&fit=crop", content: <DummyContent /> }
];

const testimonials1 = [
  { quote: "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.", name: "Sarah Chen", title: "Head of Operations", src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop" },
  { quote: "Implementation was seamless and the results were immediate. We've seen a 40% increase in productivity since transitioning.", name: "Michael Rodriguez", title: "Laboratory Director", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop" },
  { quote: "This solution has significantly improved our team's collaboration and overall security efficiency. Highly recommended!", name: "Emily Watson", title: "IT Security Analyst", src: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=3560&auto=format&fit=crop" }
];

const testimonials2 = [
  { quote: "It's like having a superpower! The ability to manage our entire access protocol dynamically has saved us countless hours.", name: "David Wright", title: "Research Scientist", src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=3387&auto=format&fit=crop" },
  { quote: "I can't imagine going back to how things were before this AI integrated assistant. Security has never been easier.", name: "Cathy Lee", title: "Product Manager", src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=3461&auto=format&fit=crop" },
  { quote: "Highly recommended for anyone looking to enhance their strict productivity and robust lab control management.", name: "Henry Ford", title: "Operations Analyst", src: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=3560&auto=format&fit=crop" }
];

const people = [
  {
    id: 1,
    name: "Maulidana F. L.",
    designation: "Software Engineer",
    image:
      "/maulidana.jpg",
  },
  {
    id: 2,
    name: "Rani Dwi M.",
    designation: "Product Manager",
    image:
      "/rani.jpg",
  },
  {
    id: 3,
    name: "Ella D. R.",
    designation: "Data Scientist",
    image:
      "/ella.jpg",
  },
  {
    id: 4,
    name: "Alya Septi A.",
    designation: "UX Designer",
    image:
      "/alya.jpg",
  },
  {
    id: 5,
    name: "Sidra Tabina H.",
    designation: "Developer",
    image:
      "/sidra.jpg",
  },
];

function About() {
  return (
    <div className="w-full bg-[#030303] text-white">
      {/* SECTION 1: Welcome Hero */}
      <section style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
          <LiquidEther colors={['#000000', '#ffffff', '#cccccc']} />
        </div>
        <div className="container flex flex-col items-center" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <h1 className="hero-title">The New Standard for Laboratory Safety</h1>
          <p className="hero-subtitle">SATMATA integrates advanced technology to automate PPE compliance. From academic labs to industrial plants, we ensure every entry is a safe one.</p>
          <div className="button-group mb-12 flex items-center justify-center gap-6">
            <Link to="/login" className="btn-primary no-underline flex items-center justify-center">Get Started</Link>
            <button className="btn-secondary" onClick={() => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' })}>Learn More</button>
          </div>
          <div className="flex flex-row items-center justify-center mt-8 w-full">
            <AnimatedTooltip items={people} />
          </div>
        </div>
      </section>

      {/* SECTION 2: Explore */}
      <section id="features-section" className="py-24 bg-[#030303] w-full relative z-10 border-t border-white/5">
        <div className="w-full max-w-[85rem] mx-auto px-2 md:px-6 lg:px-8 mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">Explore Features</h2>
          <p className="text-neutral-400 text-lg">Discover the amazing capabilities of SATMATA.</p>
        </div>
        <BentoGridDemo />
      </section>

      {/* SECTION 3: Infinite Testimonials */}
      <section className="py-24 bg-[#030303] w-full relative z-10 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-10 w-full text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Used by builders around the world</h2>
          <p className="text-neutral-400 text-lg">Everyone uses our product, except for the people who don't use it.</p>
        </div>
        <div className="flex flex-col gap-4 antialiased relative z-20">
          <InfiniteMovingCards items={testimonials1} direction="right" speed="slow" pauseOnHover={true} />
          <InfiniteMovingCards items={testimonials2} direction="left" speed="slow" pauseOnHover={true} />
        </div>
      </section>

      {/* SECTION 4: Contact Us */}
      <section style={{ position: 'relative', overflow: 'hidden' }} className="pt-24 pb-8 bg-[#030303] w-full z-10 border-t border-white/5">
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
          <LiquidEther colors={['#000000', '#ffffff', '#cccccc']} />
        </div>
        <div className="relative z-10 w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          {/* Left Column */}
          <div className="flex flex-col justify-start">
            <h2 className="text-4xl md:text-[3.5rem] leading-tight font-bold text-white mb-6 drop-shadow-xl [text-shadow:_0_4px_16px_black]">Contact us</h2>

            <p className="text-white font-medium text-[1.05rem] leading-relaxed mb-10 max-w-md drop-shadow-xl [text-shadow:_0_2px_8px_black]">
              We are always looking for ways to improve our products and services. Contact us and let us know how we can help you.
            </p>

            {/* 4 Social Boxes */}
            <div className="flex flex-row gap-4 mb-10 md:mb-20">
               {/* Gmail Box */}
               <a href="https://mail.google.com/mail/?view=cm&fs=1&to=satmata.official@gmail.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-xl inline-flex w-fit hover:scale-105 transition-transform cursor-pointer items-center justify-center">
                 <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                   <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                   <polyline points="22,6 12,13 2,6"></polyline>
                 </svg>
               </a>
               
               {/* Phone Box */}
               <div className="p-3 bg-white rounded-xl inline-flex w-fit hover:scale-105 transition-transform cursor-pointer">
                 <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                   <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                 </svg>
               </div>

               {/* Instagram Box */}
               <a href="https://www.instagram.com/satmata.official?igsh=Z25yMjc5MnFhbWMw&utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-xl inline-flex w-fit hover:scale-105 transition-transform cursor-pointer items-center justify-center">
                 <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                 </svg>
               </a>

               {/* TikTok Box */}
               <a href="https://www.tiktok.com/@.satmata?_r=1&_t=ZS-969Urjnu9fI" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-xl inline-flex w-fit hover:scale-105 transition-transform cursor-pointer items-center justify-center">
                 <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
                 </svg>
               </a>

               {/* YouTube Box */}
               <a href="https://youtube.com/@satmata-x5f?si=e5w5L36Ismce1q_0" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-xl inline-flex w-fit hover:scale-105 transition-transform cursor-pointer items-center justify-center">
                 <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                 </svg>
               </a>
            </div>


          </div>

          {/* Right Column: Form */}
          <div className="relative rounded-3xl bg-gradient-to-br from-[#18181b] via-[#09090b] to-[#000000] border border-white/5 shadow-[0_0_40px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Subtle overlay grid for form container */}
            <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '32px 32px', backgroundPosition: 'center center' }}></div>

            <div className="relative z-10 p-8 md:p-10 lg:p-12 flex flex-col gap-6">
              <div>
                <label className="block text-[0.9rem] font-medium text-neutral-300 mb-2.5">Full name</label>
                <input
                  type="text"
                  placeholder="Manu Arora"
                  className="w-full bg-[#1c1c1c] border border-transparent rounded-lg px-4 py-3.5 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-neutral-700 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[0.9rem] font-medium text-neutral-300 mb-2.5">Email Address</label>
                <input
                  type="email"
                  placeholder="support@satmata.com"
                  className="w-full bg-[#1c1c1c] border border-transparent rounded-lg px-4 py-3.5 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-neutral-700 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[0.9rem] font-medium text-neutral-300 mb-2.5">Message</label>
                <textarea
                  rows={4}
                  placeholder="Type your message here"
                  className="w-full bg-[#1c1c1c] border border-transparent rounded-lg px-4 py-3.5 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-neutral-700 transition-colors resize-none"
                ></textarea>
              </div>

              <div className="mt-2">
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=satmata.official@gmail.com" target="_blank" rel="noopener noreferrer" className="bg-[#27272a] hover:bg-[#3f3f46] text-white text-sm font-medium py-2.5 px-6 rounded-lg transition-colors w-max inline-block">
                  Submit
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Footer */}
      <footer className="w-full bg-[#030303] pt-2 pb-1 flex flex-col items-center justify-center relative overflow-hidden border-t border-white/5">
        <p className="text-white text-[10px] font-medium tracking-wide m-0 leading-none">
          © 2026 SATMATA. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default About;
