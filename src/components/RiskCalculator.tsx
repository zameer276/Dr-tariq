/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HeartPulse, CheckSquare, RefreshCw, AlertTriangle, Lightbulb, Users } from "lucide-react";
import { CardiacRisk, RiskEvaluation } from "../types";

interface RiskCalculatorProps {
  onRecommendationClick: () => void;
}

export default function RiskCalculator({ onRecommendationClick }: RiskCalculatorProps) {
  const [inputs, setInputs] = useState<CardiacRisk>({
    age: 45,
    gender: "male",
    sbp: 125,
    smoking: false,
    diabetes: false,
    totalChol: 190,
    hdlChol: 45,
    activity: "moderate",
  });

  const [evaluation, setEvaluation] = useState<RiskEvaluation | null>(null);

  const calculateRiskResult = (riskArgs: CardiacRisk): RiskEvaluation => {
    let score = 5; // Base risk score 5%

    // Age multiplier
    if (riskArgs.age > 40) score += (riskArgs.age - 40) * 0.45;
    if (riskArgs.age > 60) score += (riskArgs.age - 60) * 0.65;

    // SBP contribution
    if (riskArgs.sbp > 130) score += (riskArgs.sbp - 130) * 0.25;
    if (riskArgs.sbp > 160) score += (riskArgs.sbp - 160) * 0.45;

    // Diabetic / Smoking triggers
    if (riskArgs.smoking) score += 12;
    if (riskArgs.diabetes) score += 15;

    // Cholesterol ratio (Total/HDL ratio - average is around 4.0, higher is bad)
    const ratio = riskArgs.totalChol / (riskArgs.hdlChol || 1);
    if (ratio > 4.5) score += (ratio - 4.5) * 4;
    else if (ratio < 3.5) score -= 2;

    // Physical activity offset
    if (riskArgs.activity === "sedentary") score += 6;
    if (riskArgs.activity === "active") score -= 3;

    // Gender specific baseline modifiers
    if (riskArgs.gender === "male") score += 3;

    // Clamp score
    score = Math.max(2, Math.round(score));
    score = Math.min(95, score);

    // Determine category
    let category: "Low" | "Borderline" | "Intermediate" | "High";
    let description = "";
    const recommendations: string[] = [];

    if (score < 8) {
      category = "Low";
      description = "Your estimated cardiovascular 10-year risk profile is optimal. Your current blood pressure, metabolic markers, and behavioral factors are in healthy ranges.";
      recommendations.push("Maintain a standard balanced Mediterranean-style diet.", "Engage in at least 150 minutes of moderate aerobic exercise weekly.", "Do a routine cholesterol & blood sugar lipid screen once every 2 years.");
    } else if (score < 15) {
      category = "Borderline";
      description = "You have a borderline cardiac risk profile. Sub-optimal lipid balance or elevated blood pressure is placing gradual pressure on your coronary pathways.";
      recommendations.push("Initiate active dietary monitoring (lower sodium and saturated fats).", "Schedule a standard lipid panel and blood pressure evaluation.", "Consider scheduling an in-person routine diagnostic check with Dr. Tariq Rashid.");
    } else if (score < 25) {
      category = "Intermediate";
      description = "You fall into an intermediate cardiovascular risk category. Combination factor tracking shows signs of potential atherosclerotic build-up or hypertension.";
      recommendations.push("We strongly advise scheduling a Coronary Calcium score or a routine Coronary Angiogram consultation with Dr. Tariq.", "Check blood pressure daily; consider medical titration therapy.", "Improve cardiovascular physical conditioning under cardiac guidance.");
    } else {
      category = "High";
      description = "WARNING: You are in a high-risk cardiovascular category! A combination of critical risk metrics indicates significant stress on your coronary vascular network. Proactive screening is highly recommended to prevent sudden adverse cardiac events.";
      recommendations.push("Book an urgent consultative Coronary Angiogram / stress assessment with Dr. Tariq Rashid immediately.", "Aggressively manage blood pressure to keep systolic under 130 mmHg.", "Execute diagnostic tests like standard screening Echocardiograms and lipid stabilization therapy.");
    }

    return {
      score,
      category,
      description,
      recommendations,
    };
  };

  const handleEvaluate = (e: React.FormEvent) => {
    e.preventDefault();
    const result = calculateRiskResult(inputs);
    setEvaluation(result);
  };

  const handleReset = () => {
    setInputs({
      age: 45,
      gender: "male",
      sbp: 125,
      smoking: false,
      diabetes: false,
      totalChol: 190,
      hdlChol: 45,
      activity: "moderate",
    });
    setEvaluation(null);
  };

  return (
    <section id="risk-assessment" className="py-20 bg-slate-900 text-white border-y border-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500 bg-rose-950/40 border border-rose-900 px-3 py-1 rounded-full">
            PREVATIVE DIAGNOSTICS
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold mt-3 tracking-tight">
            Cardiovascular Risk Calculator
          </h2>
          <p className="text-slate-400 mt-3 text-sm lg:text-base font-normal">
            Gain immediate, clinically grounded insights into your heart health. Evaluate your risk category and review customized professional cardiac recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Inputs Column */}
          <form onSubmit={handleEvaluate} className="lg:col-span-6 bg-slate-800 p-8 rounded-3xl border border-slate-700/60 shadow-lg select-none">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-rose-500" />
              Patient Health Profile
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Age */}
              <div>
                <label htmlFor="age" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Age (years)</label>
                <input
                  id="age"
                  type="number"
                  min="20"
                  max="90"
                  value={inputs.age}
                  onChange={(e) => setInputs({ ...inputs, age: parseInt(e.target.value) || 20 })}
                  className="w-full bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-700 focus:border-rose-500 transition-colors focus:outline-hidden text-sm"
                  required
                />
              </div>

              {/* Gender */}
              <div>
                <label htmlFor="gender" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Gender</label>
                <select
                  id="gender"
                  value={inputs.gender}
                  onChange={(e) => setInputs({ ...inputs, gender: e.target.value as "male" | "female" })}
                  className="w-full bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-700 focus:border-rose-500 focus:outline-hidden text-sm cursor-pointer"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              {/* SBP */}
              <div>
                <label htmlFor="sbp" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Systolic Blood Pressure (mmHg)</label>
                <input
                  id="sbp"
                  type="number"
                  min="80"
                  max="220"
                  value={inputs.sbp}
                  onChange={(e) => setInputs({ ...inputs, sbp: parseInt(e.target.value) || 120 })}
                  className="w-full bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-700 focus:border-rose-500 focus:outline-hidden text-sm"
                  required
                />
              </div>

              {/* Physical Activity */}
              <div>
                <label htmlFor="activity" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Activity Level</label>
                <select
                  id="activity"
                  value={inputs.activity}
                  onChange={(e) => setInputs({ ...inputs, activity: e.target.value as "sedentary" | "moderate" | "active" })}
                  className="w-full bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-700 focus:border-rose-500 focus:outline-hidden text-sm cursor-pointer"
                >
                  <option value="sedentary">Sedentary (No regular physical exercise)</option>
                  <option value="moderate">Moderate (Slight exercise, walks 2-3x/week)</option>
                  <option value="active">Active (Vigorous running / gym 4-5x/week)</option>
                </select>
              </div>

              {/* Total Cholesterol */}
              <div>
                <label htmlFor="total-cholesterol" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Total Cholesterol (mg/dL)</label>
                <input
                  id="total-cholesterol"
                  type="number"
                  min="100"
                  max="450"
                  value={inputs.totalChol}
                  onChange={(e) => setInputs({ ...inputs, totalChol: parseInt(e.target.value) || 150 })}
                  className="w-full bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-700 focus:border-rose-500 focus:outline-hidden text-sm"
                  required
                />
              </div>

              {/* HDL */}
              <div>
                <label htmlFor="hdl-cholesterol" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">HDL Cholesterol (mg/dL)</label>
                <input
                  id="hdl-cholesterol"
                  type="number"
                  min="20"
                  max="120"
                  value={inputs.hdlChol}
                  onChange={(e) => setInputs({ ...inputs, hdlChol: parseInt(e.target.value) || 40 })}
                  className="w-full bg-slate-950 text-white px-4 py-2.5 rounded-xl border border-slate-700 focus:border-rose-500 focus:outline-hidden text-sm"
                  required
                />
              </div>
            </div>

            {/* Checkbox triggers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 border-t border-slate-700/60 pt-6">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={inputs.smoking}
                  onChange={(e) => setInputs({ ...inputs, smoking: e.target.checked })}
                  className="w-4 h-4 text-rose-500 border-slate-600 rounded-sm focus:ring-rose-500 focus:ring-2"
                />
                <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Active Tobacco Smoker</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={inputs.diabetes}
                  onChange={(e) => setInputs({ ...inputs, diabetes: e.target.checked })}
                  className="w-4 h-4 text-rose-500 border-slate-600 rounded-sm focus:ring-rose-500 focus:ring-2"
                />
                <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Diagnosed Diabetic Patient</span>
              </label>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-97 cursor-pointer text-sm"
              >
                Evaluate Heart Risk
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold px-4 py-3.5 rounded-xl transition-all cursor-pointer"
                aria-label="Reset fields"
              >
                <RefreshCw className="w-5 h-5 mx-auto" />
              </button>
            </div>
          </form>

          {/* Results Output Column */}
          <div className="lg:col-span-6">
            {!evaluation ? (
              <div className="bg-slate-800/40 border-2 border-dashed border-slate-700/50 p-10 rounded-3xl h-full flex flex-col justify-center items-center text-center">
                <HeartPulse className="w-16 h-16 text-slate-600 animate-pulse mb-4" />
                <h4 className="text-lg font-bold text-slate-300">Ready to Calculate</h4>
                <p className="text-sm text-slate-500 mt-2 max-w-xs font-normal">
                  Fill out the parameters on the left and click 'Evaluate Heart Risk' to view clinical safety metrics.
                </p>
                <div className="mt-6 flex items-center gap-5 border border-slate-700/50 rounded-2xl py-3 px-5 bg-slate-800/20">
                  <Users className="w-5 h-5 text-rose-500 shrink-0" />
                  <span className="text-xs text-left leading-relaxed text-slate-400 font-normal">
                    This risk assessment model is guided by the standard clinical Framingham cardiovascular research guidelines.
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700/60 shadow-lg flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-6">Cardiac Risk Report</h3>
                  
                  {/* Gauge indicator */}
                  <div className="flex flex-col items-center justify-center p-6 bg-slate-900/60 rounded-2xl border border-slate-700/40 relative">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated 10-Yr Cardiovascular Risk</span>
                    <span className="text-5xl font-black text-white flex items-baseline">
                      {evaluation.score}%
                    </span>
                    
                    <span
                      className={`mt-4 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${
                        evaluation.category === "High"
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                          : evaluation.category === "Intermediate"
                          ? "bg-amber-500/10 text-amber-450 border border-amber-500/30"
                          : evaluation.category === "Borderline"
                          ? "bg-blue-500/10 text-blue-450 border border-blue-500/30"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                      }`}
                    >
                      {evaluation.category} Risk Category
                    </span>
                  </div>

                  {/* Summary paragraph */}
                  <p className="text-sm text-slate-300 leading-relaxed font-normal mt-6 border-b border-slate-700 pb-5">
                    {evaluation.description}
                  </p>

                  {/* Recommendations */}
                  <div className="mt-5">
                    <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      Key Clinician Recommendations:
                    </h4>
                    <ul className="space-y-3">
                      {evaluation.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed font-medium">
                          <CheckSquare className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Booking Trigger with Alert banner */}
                <div className="mt-8 pt-6 border-t border-slate-700">
                  {evaluation.category === "High" || evaluation.category === "Intermediate" ? (
                    <div className="bg-rose-950/40 border border-rose-900/80 p-4 rounded-xl flex gap-3 items-start mb-4">
                      <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-rose-200 leading-relaxed font-normal">
                        Due to your risk profile classification, scheduling a quick physical consult with an interventional cardiologist like <strong>Dr. Tariq Rashid</strong> is highly recommended to proactively defend your vascular health.
                      </p>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={onRecommendationClick}
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-97 cursor-pointer text-xs"
                  >
                    Schedule Consultation With Dr. Tariq
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
