import React from 'react';
import { Mail, Phone, MapPin, Award, Sparkles, Send } from 'lucide-react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import FadeIn from './components/FadeIn';

export const App: React.FC = () => {
  return (
    <div className="main-wrapper bg-[#0C0C0C] min-h-screen text-[#D7E2EA] flex flex-col overflow-x-hidden">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection />

      {/* 4. Services Section */}
      <ServicesSection />

      {/* 5. Projects Section */}
      <ProjectsSection />

      {/* 6. Footer & Contact Form */}
      <footer id="contact" className="bg-[#0C0C0C] py-20 px-5 sm:px-8 md:px-10 border-t border-[#D7E2EA]/10 select-none">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* Left Column - Contact Details */}
          <div className="flex flex-col text-left justify-between h-full gap-8">
            <div>
              <FadeIn delay={0} y={30}>
                <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-sm font-light flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" /> Let&apos;s talk
                </span>
              </FadeIn>
              <FadeIn delay={0.1} y={30}>
                <h2 className="hero-heading font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight mt-3 mb-6">
                  Get in touch
                </h2>
              </FadeIn>
              <FadeIn delay={0.2} y={30}>
                <p className="text-[#D7E2EA]/80 font-light leading-relaxed text-sm sm:text-base max-w-md">
                  Have an exciting project in mind? Or want to talk about design and 3D animations? Feel free to reach out and let&apos;s build something striking.
                </p>
              </FadeIn>
            </div>

            {/* Quick Details list */}
            <div className="flex flex-col gap-5 pt-4">
              <FadeIn delay={0.3} y={20}>
                <a href="mailto:hello@shahzaib.com" className="flex items-center gap-4 text-[#D7E2EA] hover:text-purple-400 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="font-medium text-sm sm:text-base">hello@shahzaib.com</span>
                </a>
              </FadeIn>

              <FadeIn delay={0.35} y={20}>
                <div className="flex items-center gap-4 text-[#D7E2EA]">
                  <div className="w-10 h-10 rounded-full bg-pink-500/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-pink-400" />
                  </div>
                  <span className="font-medium text-sm sm:text-base">+1 (555) 3D-CREATOR</span>
                </div>
              </FadeIn>

              <FadeIn delay={0.4} y={20}>
                <div className="flex items-center gap-4 text-[#D7E2EA]">
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="font-medium text-sm sm:text-base">London, United Kingdom</span>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.45} y={10}>
              <div className="text-xs text-[#D7E2EA]/40 uppercase tracking-widest flex items-center gap-2">
                <Award className="w-4 h-4" /> &copy; {new Date().getFullYear()} Shahzaib. All Rights Reserved.
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Stylish form */}
          <div className="flex flex-col bg-[#141414] border border-[#D7E2EA]/10 rounded-[30px] p-6 sm:p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

            <FadeIn delay={0.1} y={30} className="w-full flex flex-col gap-6 text-left">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-[#1C1C1C] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 text-white transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60">Your Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-[#1C1C1C] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 text-white transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your amazing project ideas..."
                  className="w-full bg-[#1C1C1C] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 text-white transition-colors resize-none"
                />
              </div>

              <button className="w-full mt-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium uppercase tracking-wider py-3.5 text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg active:scale-[0.98]">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </FadeIn>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default App;
