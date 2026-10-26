// components/Hero.tsx
'use client';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';
import { GithubIcon, LinkedinIcon } from './Icons';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t, language } = useLanguage();

  const localTexts = {
    en: {
      greeting: "Hi, I'm Mehdi.",
      subHeading: "I build robust web applications."
    },
    fr: {
      greeting: "Salut, je suis Mehdi.",
      subHeading: "Je construis des applications web robustes."
    },
    es: {
      greeting: "Hola, soy Mehdi.",
      subHeading: "Construyo aplicaciones web robustas."
    }
  };

  const heroText = localTexts[language] || localTexts.en;

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const stagger: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28 px-6 min-h-[82vh] flex items-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16 z-10">

        {/* LEFT SIDE: Typography */}
        <motion.div variants={stagger} initial="hidden" animate="visible" className="flex-1 flex flex-col items-start">
          <motion.div variants={fadeUp} className="mb-4">
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-gray-400">
              {t.profile.role}
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#111111] leading-[1.12] mb-6">
            {heroText.greeting} <br />
            <span className="text-gray-500 font-light">{heroText.subHeading}</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-base sm:text-lg md:text-xl text-[#737373] font-light leading-relaxed mb-8 max-w-lg">
            {t.profile.bio}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <Link className="group flex items-center gap-2 bg-[#111111] text-white px-7 py-3.5 rounded-xl text-sm md:text-base font-medium hover:bg-gray-800 transition-all shadow-xs hover:shadow-md active:scale-95" href="#work">
              {t.nav.work}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
            </Link>

            <a
              href="/cv.pdf"
              download
              className="group flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm md:text-base font-medium text-[#111111] border border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all active:scale-95"
            >
              <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform"/>
              Download CV
            </a>

            <div className="flex items-center gap-2 sm:gap-3 pl-1">
              <a href={t.profile.socials.github} target="_blank" className="text-gray-400 hover:text-[#111111] transition-colors p-2 hover:scale-110">
                <GithubIcon className="w-5 h-5"/>
              </a>
              <a href={t.profile.socials.linkedin} target="_blank" className="text-gray-400 hover:text-[#111111] transition-colors p-2 hover:scale-110">
                <LinkedinIcon className="w-5 h-5"/>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="shrink-0 relative"
        >
          <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[340px] lg:h-[340px] relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-gray-50">
            <img
              src="/images/profile/profile.jpg"
              alt={t.profile.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.06)] rounded-3xl pointer-events-none"></div>
          </div>

          <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs sm:text-sm font-semibold text-gray-700">Available</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}