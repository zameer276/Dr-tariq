/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  Heart,
  Phone,
  Clock,
  MapPin,
  CheckCircle,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Stethoscope,
  BookOpen,
  Info,
  ExternalLink
} from "lucide-react";
import DoctorBio from "./components/DoctorBio";
import ServicesPanel from "./components/ServicesPanel";
import RiskCalculator from "./components/RiskCalculator";
import AppointmentForm from "./components/AppointmentForm";
import SymptomAI from "./components/SymptomAI";
import PatientTestimonialsCarousel from "./components/PatientTestimonialsCarousel";

// Import custom generated trust assets
// @ts-ignore
import portraitImg from "./assets/images/cardiologist_portrait_1779428882249.png";
// @ts-ignore
import labImg from "./assets/images/cardiology_lab_1779428905475.png";

export default function App() {
  const [selectedProcedure, setSelectedProcedure] = useState("");

  const handleServiceSelectedForBooking = (serviceName: string) => {
    setSelectedProcedure(serviceName);
    // Smooth scroll to booking
    const element = document.getElementById("booking-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const faqs = [
    {
      q: "Does Dr. Tariq Rashid treat medical emergencies at Srinagar Clinic?",
      a: "Yes. Dr. Tariq is Director & Head of Interventional Cardiology at Ujala Cygnus Hospital, our physical partner clinic, which features a 24/7 dedicated Cath Lab for acute coronary syndromes, heart attacks, and heart blocks.",
    },
    {
      q: "When and where do consultations take place?",
      a: "Consultation hours are Monday through Friday, 10:00 AM to 1:00 PM. The clinic is physical-based at Ujala Cygnus Hospital in Srinagar, Kashmir, with virtual teleconsultations available for outstation patient support.",
    },
    {
      q: "What is an Interventional Cardiologist?",
      a: "Unlike general cardiologists, interventional cardiologists specialize in performing highly sophisticated, minimally-invasive catheter procedures (through blood vessels) like Angioplasty, coronary angiograms, pacemaker placements, and septal hole closures.",
    },
    {
      q: "How can I obtain priority slot confirmation?",
      a: "Simply use our online Reception Booking form below. Once you secure the slot, click the WhatsApp confirmation key. This transfers your prefilled registration card directly to our clinic coordinators for express validation.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-rose-100 selection:text-rose-900">
      
      {/* 1. URGENT CARDIAC EMERGENCY BANNER */}
      <div className="bg-rose-950 border-b border-rose-900 text-rose-100 py-3 px-4 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 text-center md:text-left">
          <span className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse shrink-0" />
            <span>
              <strong>EMERGENCY NOTE:</strong> If you are experiencing crushing chest tightness, shortness of breath, or upper left arm discomfort, please call our 24/7 Cardiac Emergency line directly:
            </span>
          </span>
          <a
            href="tel:+917051022389"
            className="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all w-fit font-bold"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+91 7051022389</span>
          </a>
        </div>
      </div>

      {/* 2. PREMIUM CLINICAL LOGO HEADER */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-xs border-b border-slate-100 shadow-xs z-30 select-none">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Clinical affiliation */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center shadow-md">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <p className="font-extrabold text-slate-900 text-sm lg:text-base tracking-tight leading-4">
                Dr. Tariq Rashid
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-100 px-1.5 rounded-sm uppercase tracking-wider font-mono">
                  Ujala Cygnus
                </span>
                <span className="text-[10px] text-slate-500 font-medium">Srinagar, Kashmir</span>
              </div>
            </div>
          </div>

          {/* Destkop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-semibold text-slate-600">
            <button
              onClick={() => handleScrollToSection("services")}
              className="hover:text-rose-600 cursor-pointer transition-colors"
            >
              Specialties
            </button>
            <button
              onClick={() => handleScrollToSection("risk-assessment")}
              className="hover:text-rose-600 cursor-pointer transition-colors"
            >
              Risk Calculator
            </button>
            <button
              onClick={() => handleScrollToSection("doctor-bio")}
              className="hover:text-rose-600 cursor-pointer transition-colors"
            >
              About Doctor
            </button>
            <button
              onClick={() => handleScrollToSection("faqs")}
              className="hover:text-rose-600 cursor-pointer transition-colors"
            >
              Patient FAQs
            </button>
          </nav>

          {/* Action Call */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/917051022389?text=Hello%20Dr.%20Tariq%20Rashid,%20I'd%20like%20to%20consult%20regarding%20my%20cardiac%20health."
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold px-3 py-2 rounded-xl items-center gap-1 hover:bg-emerald-100 transition-colors"
            >
              <span>WhatsApp Chat</span>
            </a>
            <button
              onClick={() => handleScrollToSection("booking-section")}
              className="bg-slate-900 border border-slate-900 hover:bg-rose-600 hover:border-rose-600 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-xs transition-all active:scale-97"
            >
              Book Slot Online
            </button>
          </div>

        </div>
      </header>

      {/* 3. HIGH CONVERTING HERO BANNER GRID */}
      <section className="relative overflow-hidden pt-12 lg:pt-20 pb-16 lg:pb-24 border-b border-slate-100 bg-linear-to-b from-slate-50 to-white">
        
        {/* Subtle background graphics */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-rose-100/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-slate-100/40 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Value Proposition & Trust Badges */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full shadow-xs">
                <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="text-[10px] font-black uppercase tracking-widest text-rose-800 mt-0.5">
                  Top Heart Care in Srinagar, J&K
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                Elite Interventional <span className="text-rose-600">Cardiology</span> Clinic
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal max-w-2xl">
                Headed by <strong>Dr. Tariq Rashid</strong> (MBBS, MD, DM Cardiology SKIMS), a highly acclaimed Gold Medalist with 11+ years of surgical mastery. Safeguard your family against sudden cardiac events with Srinagar's most trusted endovascular care.
              </p>

              {/* Conversion bullet parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">5000+ Successful Interventions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">Gold Medalist — SKIMS trained</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">10:00 AM – 1:00 PM Weekdays</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-semibold text-slate-700">Active Priority WhatsApp Booking</span>
                </div>
              </div>

              {/* Core responsive Call To Actions */}
              <div className="flex flex-wrap gap-4 select-none">
                <button
                  onClick={() => handleScrollToSection("booking-section")}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-8 py-4 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all duration-300 flex items-center gap-2 active:scale-97 text-sm lg:text-base"
                >
                  <span>Secure Appointment Slot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="https://wa.me/917051022389?text=Hello%20Dr.%20Tariq%20Rashid,%20I%20am%20seeking%20urgent%20guidance%20for%20a%20cardiac%20consult."
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 text-sm lg:text-base animate-pulse-slow"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Trust badges footer */}
              <div className="pt-4 border-t border-slate-150 flex items-center gap-6">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none">11+</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1 leading-none">Yrs Exp</p>
                </div>
                <div className="border-l border-slate-200 h-8 self-center"></div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-rose-600 leading-none">5000+</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1 leading-none">Interventions</p>
                </div>
                <div className="border-l border-slate-200 h-8 self-center"></div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-slate-900 leading-none">99.4%</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1 leading-none">Success Rate</p>
                </div>
              </div>

            </div>

            {/* Doctor portrait collage */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                
                {/* Back glow decoration */}
                <div className="absolute inset-4 bg-rose-600/10 rounded-3xl blur-xl"></div>

                <div className="relative bg-white border border-slate-200 p-4 rounded-3xl shadow-xl">
                  <img
                    src={portraitImg}
                    alt="Dr. Tariq Rashid - Chief Cardiologist"
                    className="w-full h-auto object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay nameplate */}
                  <div className="mt-4 p-4 bg-slate-950 text-white rounded-xl">
                    <p className="font-extrabold text-sm flex items-center gap-1">
                      Dr. Tariq Rashid
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5 tracking-wide">
                      MBBS, MD, DM Cardiology (Gold Medalist)
                    </p>
                  </div>
                </div>

                {/* Floating Trust Metrics card */}
                <div className="absolute -bottom-6 -left-6 bg-white border border-slate-150 p-4 rounded-2xl shadow-lg flex items-center gap-3 max-w-[200px]">
                  <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 shrink-0">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900 leading-tight">Emergency Desk</p>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">24/7 Cath Lab access in Srinagar</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CLINICAL PHOTO SPLIT SECTION */}
      <section className="py-12 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 rounded-2xl overflow-hidden shadow-md max-h-[180px] md:max-h-[220px]">
              <img
                src={labImg}
                alt="Coronary Mapping Angiography Lab J&K"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-8">
              <h3 className="text-lg font-black text-slate-950 leading-tight">State-of-the-Art Heart Center Affiliate</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed font-normal">
                Dr. Tariq's primary inpatient treatments reside at <strong>Ujala Cygnus Hospital, Srinagar</strong>, integrated with digital coronary angiogram suites, intra-aortic balloon pumps, high-precision pacemaker monitors, and specialized ICU bays designed for immediate, life-defense cardiovascular interventions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE CARDIOLOGY SERVICES LIST */}
      <ServicesPanel onServiceSelect={handleServiceSelectedForBooking} />

      {/* 6. INTERACTIVE PREVENTATIVE RISK ESTIMATOR */}
      <RiskCalculator onRecommendationClick={() => handleScrollToSection("booking-section")} />

      {/* 7. DR TARIQ RASHID BIOGRAPHY GIRD */}
      <DoctorBio portraitUrl={portraitImg} onBookClick={() => handleScrollToSection("booking-section")} />

      {/* 8. ACTIVE PATIENT REGISTRATION FORM & COGNITIVE BOOKING */}
      <AppointmentForm
        prefilledReason={selectedProcedure}
        onClearPrefill={() => setSelectedProcedure("")}
      />

      {/* 10. FAQS DESK */}
      <section id="faqs" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
              LEARNING ROOM
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-slate-350 transition-colors"
              >
                <h3 className="text-sm lg:text-base font-bold text-slate-950 flex items-start gap-2.5">
                  <span className="text-rose-500 font-mono text-[11px] bg-rose-50 px-2 py-0.5 rounded-sm shrink-0">Q</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs lg:text-sm text-slate-600 mt-3 pl-8 leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PATIENT TESTIMONIALS CAROUSEL */}
      <PatientTestimonialsCarousel />

      {/* 11. LOCATION CLINIC PATHFINDER & CONTACT */}
      <section className="py-16 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-rose-500 font-mono">PHYSICAL DISPATCH</span>
            <h2 className="text-3xl lg:text-4xl font-black tracking-tight leading-none">Find Dr. Tariq Rashid in Srinagar</h2>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              Consultations take place at our primary inpatient hub, <strong>Ujala Cygnus Healthcare Services, Srinagar</strong>. Designed with a 24-hour critical care desk, cardiac ambulance sync, and premium patient lounges.
            </p>
            
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">Inpatient & OPD Center Address</p>
                  <p className="text-xs text-slate-400 mt-0.5 font-normal">Ujala Cygnus Hospital, Srinagar, Jammu & Kashmir, PIN-190001</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">OPD Diagnostic Hours</p>
                  <p className="text-xs text-slate-400 mt-0.5 font-normal">10:00 AM – 1:00 PM (Monday to Friday)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">Reception Desk Mobile & WhatsApp</p>
                  <p className="text-xs text-slate-400 mt-0.5 font-normal">Inquire instantly: +91 7051022389</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <a
                href="https://wa.me/917051022389?text=Hello%20Dr.%20Tariq%20Rashid,%20I'd%20like%20to%20navigate%20to%20your%20hospital%20for%20a%20cardiac%20OPD."
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-5 rounded-xl flex items-center gap-1.5 transition-colors"
                aria-label="Direct navigation check"
              >
                <span>Google Maps Landmark Route</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4">
            <h3 className="text-lg font-bold text-rose-500 flex items-center gap-1.5">
              <Stethoscope className="w-5 h-5 text-rose-500" />
              Urgent Patient Triage Info
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Our cardiac department accommodates express diagnostic referrals. Fast tracks are available for urgent Coronary Angiography and Pacemaker troubleshooting. Bring any previous SKIMS records, clinical medications logs, and current lab panels directly to the front desk.
            </p>
            <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/80">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">OPD Infoline</p>
              <a
                href="tel:+917051022389"
                className="text-lg font-black text-white hover:text-rose-500 transition-colors block mt-1"
              >
                +91 7051022389
              </a>
              <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                Front reception desks are online now
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 12. FLOATING CARDIAC AI SYMPTOM ANALYSIS */}
      <SymptomAI />

      {/* Footer copyright */}
      <footer className="bg-slate-950 py-8 border-t border-slate-900 text-center">
        <p className="text-xs text-slate-600 font-medium">
          &copy; {new Date().getFullYear()} Dr. Tariq Rashid, Dept. of Interventional Cardiology — Ujala Cygnus Healthcare Services. All Rights Reserved.
        </p>
        <p className="text-[10px] text-slate-700 mt-2 font-normal leading-relaxed max-w-xl mx-auto px-4">
          Disclaimer: This web site, the cardiac risk estimator, and the Symptom Assist AI chat model are virtual screening tools designed for convenience and general information. They do NOT provide official medical advice or diagnostic treatment. Always consult Dr. Tariq Rashid physically for cardiac symptoms.
        </p>
      </footer>

    </div>
  );
}
