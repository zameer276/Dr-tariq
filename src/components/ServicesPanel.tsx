/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Activity, ShieldCheck, Heart, Info, X, Zap } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  symptoms: string[];
  preparation: string[];
  urgency: "Routine" | "Urgent" | "Critical";
  iconName: "angio" | "pacemaker" | "device" | "heartfailure" | "preventative";
}

interface ServicesPanelProps {
  onServiceSelect: (serviceName: string) => void;
}

export default function ServicesPanel({ onServiceSelect }: ServicesPanelProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      id: "angio-plasty",
      title: "Coronary Angiogram & Angioplasty",
      shortDesc: "Precise imaging of coronary arteries followed by balloon stenting to clear blockages and stop heart attacks.",
      fullDesc: "An angiogram is a high-definition diagnostic mapping that visualizes blockages in the heart's blood supply. If critical narrowing is found, an angioplasty is performed immediately by inserting a miniature stent (mesh-scaffold) to restore robust blood circulation, mitigating symptoms and preventing muscle damage.",
      symptoms: ["Crushing/squeezing chest pressure (angina)", "Pain radiating to left arm or neck", "Unexplained extreme fatigue during minimal exertion"],
      preparation: [
        "Typically requires 4-6 hours of fasting before the procedure",
        "Maintain normal medications unless explicitly told otherwise by Dr. Tariq",
        "Come with recent blood reports (especially Kidney function tests - Serum Creatinine)",
      ],
      urgency: "Critical",
      iconName: "angio",
    },
    {
      id: "pacemaker",
      title: "Pacemaker & ICD Implantation",
      shortDesc: "Surgical placement of battery-powered rhythm stabilizers to remedy slow heartbeats (bradycardia) or heart blocks.",
      fullDesc: "Implants a small, state-of-the-art pulse generator beneath the collarbone. It monitors the heart rate 24/7. In patients with abnormally sluggish rhythms, it sends micro-electric impulses to normalize the contraction sequence, preventing dangerous fainting spells and shortness of breath.",
      symptoms: ["Frequent unexplained dizziness or fainting (syncope)", "Slow heart rate below 50 BPM", "Extreme fatigue and chest fluttering"],
      preparation: [
        "Brief overnight hospitalization is or will be scheduled",
        "Requires blood thinners (anticoagulants) to be temporarily structured 3-5 days prior, as directed by Dr. Tariq",
        "Avoid eating or drinking after midnight on the night prior to surgical placement",
      ],
      urgency: "Urgent",
      iconName: "pacemaker",
    },
    {
      id: "device-closure",
      title: "Congenital Device Closures (ASD/VSD/PDA)",
      shortDesc: "Minimally invasive keyhole closures of hereditary septal defects ('holes in the heart') without open surgery.",
      fullDesc: "Using catheter-guided structural medicine, custom mesh umbrellas are steered directly into heart chambers to seal congenital defects. This stops blood from shunting incorrectly, reducing pulmonary strain, protecting lung vessels, and avoiding the necessity of open-chest bypass surgeries.",
      symptoms: ["Frequent lung infections as a child/adult", "Unexplained shortness of breath on exertion", "Heart murmurs detected during physicals"],
      preparation: [
        "A baseline Transesophageal Echocardiogram (TEE) is conducted",
        "Basic fasting rules are maintained",
        "Usually discharged healthy from the care center within 24 to 48 hours",
      ],
      urgency: "Routine",
      iconName: "device",
    },
    {
      id: "heart-failure",
      title: "Modern Heart Failure Management",
      shortDesc: "Comprehensive therapeutic clinic using leading medical pharmacology to optimize ventricle pumping power.",
      fullDesc: "A complete treatment regime utilizing guideline-directed medical therapy, volume regulation (diuretics), and cardiac resynchronization therapy (CRT) if needed. This improves life expectancy, reduces hospital admissions, and helps patients achieve energetic quality of life.",
      symptoms: ["Severe ankle/foot swelling (edema)", "Inability to breathe easily while lying flat in bed", "Rapid or skipping heartbeats"],
      preparation: [
        "Bring a diary of daily body weights if monitored",
        "Bring ALL current cardiology prescriptions you are taking",
        "Be prepared for a quick desktop Echocardiogram during clinic hours",
      ],
      urgency: "Urgent",
      iconName: "heartfailure",
    },
    {
      id: "preventative",
      title: "Preventative Cardiology & Hypertension Clinic",
      shortDesc: "Aggressive clinical tracking of blood pressure, lipid fractions, and familial risk profiles.",
      fullDesc: "Designed for individuals with a strong family history of early heart attacks. By mapping lipid abnormalities, arterial stiffness, and blood pressure fluctuations, Dr. Tariq constructs lifestyle modifications and medication schedules to proactively defend coronary arteries.",
      symptoms: ["Persistent morning headaches (high blood pressure sign)", "Chest tightness during stress", "Strong family history of early heart attacks"],
      preparation: [
        "12-hour testing fast for accurate comprehensive lipid metrics",
        "Avoid caffeine or nicotine on the morning of screening for accurate blood pressure checks",
        "Bring a complete log of your home blood pressure files",
      ],
      urgency: "Routine",
      iconName: "preventative",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
            OUR SPECIALTIES
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Advanced Clinical Interventions
          </h2>
          <p className="text-slate-600 mt-3">
            With 11+ years of interventional cardiosurgical mastery, Dr. Tariq Rashid provides painless, high-success cardiac solutions in Srinagar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="group border border-slate-200 hover:border-rose-300 rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 bg-slate-50/50 hover:bg-white flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-all duration-300">
                    {service.iconName === "angio" && <Activity className="w-6 h-6" />}
                    {service.iconName === "pacemaker" && <Zap className="w-6 h-6" />}
                    {service.iconName === "device" && <Heart className="w-6 h-6" />}
                    {service.iconName === "heartfailure" && <Activity className="w-6 h-6" />}
                    {service.iconName === "preventative" && <ShieldCheck className="w-6 h-6" />}
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                      service.urgency === "Critical"
                        ? "bg-rose-100 text-rose-800 border border-rose-200"
                        : service.urgency === "Urgent"
                        ? "bg-amber-100 text-amber-800 border border-amber-200"
                        : "bg-slate-100 text-slate-800 border border-slate-200"
                    }`}
                  >
                    {service.urgency}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  Symptom Guidance
                </button>
                <button
                  type="button"
                  onClick={() => onServiceSelect(service.title)}
                  className="text-xs font-bold bg-slate-900 text-white hover:bg-rose-600 hover:text-white px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
                >
                  Select & Book
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal display for service details */}
        {selectedService && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 relative animate-scale-up">
              
              {/* Header */}
              <div className="bg-slate-950 p-6 text-white relative">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400 font-mono bg-rose-950 border border-rose-900 px-2.5 py-0.5 rounded-full">
                    {selectedService.urgency} Service
                  </span>
                </div>
                <h3 className="text-xl lg:text-2xl font-extrabold mt-2 tracking-tight">
                  {selectedService.title}
                </h3>
              </div>

              {/* Scrollable details */}
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {selectedService.fullDesc}
                </p>

                {/* Patient symptoms criteria */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    Target Cardiac Symptoms
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedService.symptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-rose-500 shrink-0">●</span>
                        <span className="font-medium">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pre op mapping guidance */}
                <div className="mt-6 bg-slate-50 p-5 rounded-2xl border border-slate-150">
                  <h4 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-pulse"></span>
                    Patient Preparation Instructions
                  </h4>
                  <ul className="mt-3 space-y-1.5">
                    {selectedService.preparation.map((prep, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed font-normal">
                        <span className="text-slate-400 font-bold font-mono">{idx + 1}.</span>
                        <span>{prep}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Booking button section */}
              <div className="bg-slate-50 p-5 border-t border-slate-150 flex flex-wrap gap-3 justify-end items-center">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer text-xs font-semibold rounded-lg"
                >
                  Dismiss Guidance
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onServiceSelect(selectedService.title);
                    setSelectedService(null);
                  }}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-all active:scale-97"
                >
                  Prepare & Book Appointment
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </section>
  );
}
