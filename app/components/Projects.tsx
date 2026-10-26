// components/Projects.tsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { GithubIcon, ExternalLinkIcon, PlayIcon, CloseIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { useLanguage } from '@/context/LanguageContext';

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 320, damping: 32 },
      opacity: { duration: 0.2 },
      scale: { duration: 0.2 },
    },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: 'spring' as const, stiffness: 320, damping: 32 },
      opacity: { duration: 0.2 },
    },
  }),
};

export default function Projects() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const thumbnailContainerRef = useRef<HTMLDivElement>(null);

  const gallery: string[] = selectedProject?.gallery && selectedProject.gallery.length > 0
    ? selectedProject.gallery
    : (selectedProject?.coverImage ? [selectedProject.coverImage] : []);

  const handleOpenProject = (project: any) => {
    setSelectedProject(project);
    setPage([0, 0]);
  };

  const paginate = (newDirection: number) => {
    if (gallery.length <= 1) return;
    const newPage = page + newDirection;
    if (newPage < 0) {
      setPage([gallery.length - 1, newDirection]);
    } else if (newPage >= gallery.length) {
      setPage([0, newDirection]);
    } else {
      setPage([newPage, newDirection]);
    }
  };

  const jumpTo = (index: number) => {
    if (index === page) return;
    setPage([index, index > page ? 1 : -1]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowLeft') {
        paginate(-1);
      } else if (e.key === 'ArrowRight') {
        paginate(1);
      }
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, page, gallery.length]);

  // Keep active thumbnail centered in view smoothly
  useEffect(() => {
    if (thumbnailContainerRef.current) {
      const activeThumb = thumbnailContainerRef.current.children[page] as HTMLElement | undefined;
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [page]);

  return (
    <section id="work" className="py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 sm:mb-16"
      >
        <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2 block">
          Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-[#111111] tracking-tight">
          {t.sections.selectedWorks}
        </h2>
      </motion.div>
      
      {/* Fixed & Enhanced Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
        {t.projects.map((project, index) => {
          const techList = Object.values(project.techStack || {}).flat() as string[];
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group cursor-pointer bg-white rounded-2xl sm:rounded-3xl md:rounded-[2rem] p-4 sm:p-6 border border-gray-200/80 hover:border-gray-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              onClick={() => handleOpenProject(project)}
            >
              <div>
                {/* Card Showcase Image */}
                <div className="aspect-[16/10] bg-[#F7F8FA] rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden relative mb-4 sm:mb-5 flex items-center justify-center p-2 sm:p-3 group-hover:border-gray-200 transition-colors">
                  <img 
                    src={project.coverImage} 
                    alt={project.title} 
                    className="w-full h-full object-contain object-center rounded-lg sm:rounded-xl group-hover:scale-105 transition-transform duration-500" 
                    onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                  />
                  {/* Hover Overlay Badge (Hidden on touch devices, shown on hover) */}
                  <div className="absolute inset-0 bg-black/15 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center">
                    <span className="bg-white/95 text-gray-900 px-5 py-2.5 rounded-full text-xs font-semibold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1.5 border border-gray-100">
                      <span>{t.sections.viewDetails}</span>
                      <ExternalLinkIcon className="w-3.5 h-3.5 opacity-70" />
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                  <h3 className="text-lg sm:text-2xl font-semibold text-[#111111] group-hover:text-black transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs font-mono text-gray-400 font-normal">0{index + 1}</span>
                </div>

                <p className="text-[#666666] font-light text-xs sm:text-base leading-relaxed line-clamp-2 mb-4">
                  {project.shortDescription}
                </p>
              </div>

              {/* Card Footer: Tech stack preview pills */}
              <div className="pt-3 sm:pt-4 border-t border-gray-100 flex items-center justify-between gap-2 mt-auto">
                <div className="flex flex-wrap gap-1 sm:gap-1.5">
                  {techList.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-[10px] sm:text-[11px] font-medium bg-gray-100 text-gray-700 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                  {techList.length > 3 && (
                    <span className="text-[10px] sm:text-[11px] font-medium text-gray-400 px-1 py-0.5">
                      +{techList.length - 3}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-gray-900 flex items-center gap-1 group-hover:translate-x-1 transition-transform shrink-0">
                  <span className="hidden xs:inline">{t.sections.viewDetails}</span>
                  <ChevronRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Project Details Modal (Slide in images - Mobile Responsive) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 lg:p-8 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedProject(null)} 
          >
            <motion.div 
              initial={{ y: 50, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 40, scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-5xl h-[92vh] sm:h-auto sm:max-h-[90vh] lg:h-[640px] rounded-t-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden relative flex flex-col"
              onClick={(e) => e.stopPropagation()} 
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 md:px-8 border-b border-gray-100 bg-white/95 backdrop-blur-md flex-shrink-0 z-20">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200/50 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {t.sections.viewDetails}
                  </span>
                  <span className="text-xs font-semibold text-gray-800 font-sans truncate sm:hidden">
                    {selectedProject.title}
                  </span>
                  <span className="text-xs text-gray-400 font-mono hidden sm:inline truncate">
                    {selectedProject.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline-block text-[10px] font-mono uppercase text-gray-400 bg-gray-100 px-2 py-1 rounded-md border border-gray-200/60">
                    ESC
                  </span>
                  <button 
                    onClick={() => setSelectedProject(null)} 
                    aria-label="Close modal"
                    className="p-1.5 sm:p-2 text-gray-500 hover:text-black bg-gray-100 hover:bg-gray-200 rounded-full transition-all duration-200 hover:rotate-90 active:scale-95"
                  >
                    <CloseIcon className="w-4 h-4 sm:w-5 sm:h-5"/>
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto lg:overflow-hidden p-4 sm:p-6 md:p-8 lg:p-10 custom-scrollbar">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 h-auto lg:h-full items-stretch">
                  
                  {/* Left Column: Horizontal Slide-in Image Carousel */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-auto lg:h-full gap-2 sm:gap-3">
                    {/* Viewport for Sliding Images */}
                    <div className="relative w-full aspect-[16/10] sm:aspect-video lg:aspect-auto lg:flex-1 min-h-[190px] sm:min-h-[260px] lg:min-h-[320px] bg-[#F9F9FB] rounded-xl sm:rounded-2xl md:rounded-3xl border border-gray-200/80 overflow-hidden flex items-center justify-center shadow-inner group">
                      <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                          key={page}
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          className="absolute inset-0 flex items-center justify-center p-2.5 sm:p-4"
                        >
                          <img 
                            src={gallery[page] || selectedProject.coverImage} 
                            alt={`${selectedProject.title} screenshot ${page + 1}`} 
                            className="w-full h-full object-contain object-center rounded-lg sm:rounded-xl select-none"
                            draggable={false}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* Floating Counter Pill */}
                      {gallery.length > 1 && (
                        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-black/75 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-mono px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-md z-10 tracking-widest pointer-events-none">
                          {page + 1} / {gallery.length}
                        </div>
                      )}

                      {/* Slide Navigation Left/Right Buttons */}
                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              paginate(-1);
                            }}
                            aria-label="Previous image"
                            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md sm:shadow-lg border border-black/5 backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-10"
                          >
                            <ChevronLeftIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              paginate(1);
                            }}
                            aria-label="Next image"
                            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md sm:shadow-lg border border-black/5 backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-10"
                          >
                            <ChevronRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Interactive Slide Thumbnail Strip */}
                    {gallery.length > 1 && (
                      <div className="pt-1.5 sm:pt-2 px-0.5 flex-shrink-0 w-full overflow-hidden">
                        {/* Thumbnail Selector */}
                        <div 
                          ref={thumbnailContainerRef}
                          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 no-scrollbar scroll-smooth w-full"
                        >
                          {gallery.map((img: string, i: number) => {
                            const isActive = i === page;
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() => jumpTo(i)}
                                aria-label={`Slide to image ${i + 1}`}
                                className={`relative flex-shrink-0 w-12 h-8 sm:w-16 sm:h-11 rounded-md sm:rounded-lg overflow-hidden border-2 transition-all duration-200 p-0.5 bg-[#F9F9FB] cursor-pointer ${
                                  isActive 
                                    ? 'border-black ring-2 ring-black/10 scale-105 shadow-sm opacity-100' 
                                    : 'border-transparent opacity-50 hover:opacity-100 hover:border-gray-300'
                                }`}
                              >
                                <img 
                                  src={img} 
                                  alt={`Thumbnail ${i + 1}`} 
                                  className="w-full h-full object-contain rounded-xs"
                                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Project Information */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-auto lg:h-full">
                    <div className="flex flex-col">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#111111] tracking-tight mb-2 sm:mb-3">
                        {selectedProject.title}
                      </h2>
                      
                      {/* Description with contained scroll if needed */}
                      <div className="overflow-y-auto max-h-[160px] sm:max-h-[170px] lg:max-h-[140px] pr-2 mb-4 sm:mb-6 custom-scrollbar">
                        <p className="text-xs sm:text-sm lg:text-base text-[#555555] font-light leading-relaxed">
                          {selectedProject.longDescription}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="mb-4 sm:mb-5">
                        <h4 className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2 sm:mb-3">
                          {t.sections.technologies}
                        </h4>
                        <div className="flex flex-col gap-2.5 sm:gap-3">
                          {Object.entries(selectedProject.techStack || {}).map(([category, techs]) => (
                            <div key={category} className="flex flex-col gap-1">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-gray-700 tracking-wide">
                                {category}
                              </span>
                              <div className="flex gap-1.5 flex-wrap">
                                {(techs as string[]).map((tech, i) => (
                                  <span 
                                    key={i} 
                                    className="text-[11px] sm:text-xs font-medium bg-gray-100 text-gray-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg border border-gray-200/50"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-3 sm:pt-4 border-t border-gray-100 flex-shrink-0 mt-3 sm:mt-auto">
                      {selectedProject.links?.demo ? (
                        <a 
                          href={selectedProject.links.demo} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-black text-white px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium shadow-sm hover:shadow-lg transition-all active:scale-98"
                        >
                          {selectedProject.links.demo.includes('vimeo') || selectedProject.links.demo.includes('youtube') 
                            ? <PlayIcon className="w-4 h-4"/> 
                            : <ExternalLinkIcon className="w-4 h-4"/>
                          }
                          <span>{t.sections.livePreview}</span>
                        </a>
                      ) : (
                        <span className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-50 text-gray-400 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-xs font-medium cursor-not-allowed border border-gray-200/70">
                          <ExternalLinkIcon className="w-4 h-4 opacity-40"/>
                          <span>{t.sections.noDemo}</span>
                        </span>
                      )}

                      {selectedProject.links?.github ? (
                        <a 
                          href={selectedProject.links.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-gray-400 text-[#111111] px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium hover:bg-gray-50 shadow-2xs hover:shadow-sm transition-all active:scale-98"
                        >
                          <GithubIcon className="w-4 h-4"/>
                          <span>{t.sections.sourceCode}</span>
                        </a>
                      ) : (
                        <span className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-50 border border-gray-200/70 text-gray-400 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl text-xs font-medium cursor-not-allowed">
                          <GithubIcon className="w-4 h-4 opacity-40"/>
                          <span>{t.sections.privateCode}</span>
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
