/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck, HeartPulse } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface Testimonial {
  id: string;
  name: string;
  location: string;
  procedure: string;
  rating: number;
  text: string;
  date: string;
}

export default function PatientTestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: "t-1",
      name: "Ghulam Nabi Wani",
      location: "Sopore, Kashmir",
      procedure: "Primary Coronary Angioplasty (Emergency Stent)",
      rating: 5,
      text: "Severe, crushing chest pressure started in the middle of the night. We rushed directly to Srinagar, where Dr. Tariq Rashid immediately performed an emergency primary angioplasty. His swift expertise and precise stenting saved my life. Alhamdulillah, I am walking regularly now without any fatigue.",
      date: "April 2026",
    },
    {
      id: "t-2",
      name: "Hafiza Banu",
      location: "Soura, Srinagar",
      procedure: "Congenital ASD Device Closure ('Keyhole' Heart Hole Cure)",
      rating: 5,
      text: "Discovering an ASD structural hole in my heart as an adult was terrifying, but Dr. Tariq Rashid put all my worries to rest. He carried out a keyhole device closure through a tiny catheter. The procedural approach was completely painless, and I was discharged healthy inside 36 hours.",
      date: "February 2026",
    },
    {
      id: "t-3",
      name: "Abdul Rehman Sheikh",
      location: "Kupwara, Kashmir",
      procedure: "Dual-Chamber Permanent Pacemaker Implantation",
      rating: 5,
      text: "I was suffering from debilitating dizzy spells, fatigue, and my pulse rate was dropping below 35 BPM. Dr. Tariq successfully diagnosed a complete third-degree heart block and implanted a pacemaker. His deep clinical precision and reassuring reassurance made all the difference.",
      date: "December 2025",
    },
    {
      id: "t-4",
      name: "Muzaffar Ahmad Rather",
      location: "Lal Bazar, Srinagar",
      procedure: "Advanced Heart Failure Management Clinic",
      rating: 5,
      text: "Severe ankle edema and an inability to breathe flat had completely taken away my peace of mind. Under Dr. Tariq's meticulous guide-directed medical treatment, my heart pumping capacity has recovered drastically. Now I can sleep comfortably and lead an active life again.",
      date: "October 2025",
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000); // Transitions automatically every 6 seconds
    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index: number) => {
    setIsAutoPlaying(false);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const current = testimonials[currentIndex];

  // Custom variants for sliding motion animations
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 260, damping: 25 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 260, damping: 25 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <section id="patient-testimonials" className="py-20 bg-slate-50 border-t border-slate-100 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
            SOCIAL PROOF & REVIEWS
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Patient Testimonials
          </h2>
          <p className="text-slate-600 mt-3 text-sm max-w-xl mx-auto font-normal">
            Read direct experiences from local Kashmiri families whose lives were safeguarded by Dr. Tariq Rashid's interventional cardiology team.
          </p>
        </div>

        {/* Carousel Window */}
        <div 
          className="relative px-2 md:px-10"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          
          <div className="relative bg-white border border-slate-200/80 rounded-3xl shadow-lg p-6 md:p-10 min-h-[380px] md:min-h-[320px] flex flex-col justify-between">
            
            {/* Ambient background icons */}
            <div className="absolute top-6 right-8 text-rose-500/10 pointer-events-none">
              <Quote className="w-24 h-24 rotate-180" />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="space-y-6 flex-1 flex flex-col justify-between z-10"
              >
                <div>
                  {/* Rating & Action Category Badge row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star 
                          key={idx} 
                          className={`w-4.5 h-4.5 shrink-0 ${
                            idx < current.rating 
                              ? "fill-amber-400 text-amber-400" 
                              : "text-slate-200"
                          }`} 
                        />
                      ))}
                    </div>
                    
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-150 px-2.5 py-1 rounded-full">
                      <HeartPulse className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                      <span>{current.procedure}</span>
                    </span>
                  </div>

                  {/* Medical quote */}
                  <blockquote className="text-sm md:text-base text-slate-700 font-medium leading-relaxed mt-6 relative italic">
                    "{current.text}"
                  </blockquote>
                </div>

                {/* Patient description footer */}
                <div className="pt-4 border-t border-slate-150 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 border border-slate-200 text-sm">
                      {current.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-950 flex items-center gap-1.5 leading-none">
                        {current.name}
                        <ShieldCheck className="w-4 h-4 text-emerald-500 fill-emerald-50" />
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">{current.location} • Verified Case Record</p>
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider hidden sm:block">
                    {current.date}
                  </span>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 bg-white hover:bg-slate-50 rounded-full border border-slate-250 shadow-md flex items-center justify-center text-slate-600 hover:text-rose-600 active:scale-90 transition-all cursor-pointer z-20"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 w-10 md:w-12 h-10 md:h-12 bg-white hover:bg-slate-50 rounded-full border border-slate-250 shadow-md flex items-center justify-center text-slate-600 hover:text-rose-600 active:scale-90 transition-all cursor-pointer z-20"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

        </div>

        {/* Carousel Indicators / Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mt-8 select-none">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleDotClick(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIndex 
                  ? "w-8 h-2 bg-rose-600" 
                  : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
