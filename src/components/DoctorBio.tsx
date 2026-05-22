/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, ShieldCheck, HeartPulse, Sparkles, GraduationCap, CheckCircle } from "lucide-react";

interface DoctorBioProps {
  portraitUrl: string;
  onBookClick: () => void;
}

export default function DoctorBio({ portraitUrl, onBookClick }: DoctorBioProps) {
  const achievements = [
    {
      icon: Award,
      title: "Gold Medalist",
      desc: "Awarded top honor in Cardiology for exceptional clinical/academic performance.",
      color: "text-amber-500 bg-amber-50 border-amber-200",
    },
    {
      icon: HeartPulse,
      title: "5000+ Successes",
      desc: "Over five thousand life-saving coronary angioplasties, pacemaker implants & structural heart interventions.",
      color: "text-rose-500 bg-rose-50 border-rose-200",
    },
    {
      icon: ShieldCheck,
      title: "11+ Years Experience",
      desc: "A decade of heading premier cardiovascular critical care and emergency cardiac departments.",
      color: "text-emerald-500 bg-emerald-50 border-emerald-200",
    },
  ];

  const credentials = [
    "Director & Head, Dept of Interventional Cardiology",
    "Sr. Consultant Interventional Cardiologist",
    "DM Cardiology — SKIMS (Sher-i-Kashmir Institute of Medical Sciences)",
    "MD Internal Medicine — SKIMS",
    "MBBS — Renowned J&K Government Medical Institution",
  ];

  return (
    <section id="doctor-bio" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Portrait and Stats Columns */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-sm rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 transition-all duration-300 hover:shadow-2xl">
              <img
                src={portraitUrl}
                alt="Dr. Tariq Rashid - Cardiologist"
                className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
              
              {/* Gold Medal Floating Badge */}
              <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                <Sparkles className="w-3 h-3 animate-pulse" />
                <span>Gold Medalist</span>
              </div>

              {/* Consultation Hours Floating Bar */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs p-3.5 rounded-2xl shadow-md border border-slate-100/30">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest text-center">CONSULTATION HOURS</p>
                <p className="text-sm font-bold text-slate-900 text-center mt-0.5">10:00 AM – 1:00 PM</p>
                <p className="text-[11px] font-medium text-rose-600 text-center">Monday – Friday</p>
              </div>
            </div>

            {/* Quick trust strip */}
            <div className="mt-6 flex items-center gap-2 bg-slate-100 py-2 px-4 rounded-full border border-slate-200 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs font-semibold text-slate-700">Currently accepting new patients at Srinagar Clinic</span>
            </div>
          </div>

          {/* Bio text detail Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold tracking-widest text-rose-600 uppercase bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                MEET YOUR CARDIOLOGIST
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
              Dr. Tariq Rashid
            </h2>
            <p className="text-lg font-semibold text-slate-500 mt-2">
              Director & Head, Department of Interventional Cardiology — Ujala Cygnus Hospital
            </p>

            <p className="text-slate-600 mt-6 leading-relaxed text-base">
              Dr. Tariq Rashid is a distinguished, gold-medalist cardiosurgeon and clinician in Kashmir, acknowledged for his masterful clinical precision and life-saving expertise. Specializing in advanced minimally-invasive endovascular interventions, Dr. Tariq has completed more than 5,000 successful complex procedures, helping patients reclaim active, healthy lifestyles.
            </p>

            {/* Medical Credentials list */}
            <div className="mt-6 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-rose-500" />
                Medical Qualifications & Positions
              </h3>
              <ul className="space-y-3">
                {credentials.map((cred, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 font-medium">{cred}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Achievements row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {achievements.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className={`p-4 rounded-xl border ${item.color} flex flex-col transition-transform duration-300 hover:-translate-y-1`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-5 h-5 shrink-0" />
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all duration-300 flex items-center gap-2 active:scale-97 text-sm lg:text-base"
              >
                Schedule Consultation
              </button>
              <a
                href="https://wa.me/917051022389?text=Hello%20Dr.%20Tariq%20Rashid,%20I'd%20like%20to%20inquire%20about%20a%20cardiac%20consultation."
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 text-sm lg:text-base"
              >
                Inquire via WhatsApp
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
