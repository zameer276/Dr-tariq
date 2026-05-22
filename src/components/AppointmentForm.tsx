/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Phone, Mail, Calendar, Clock, Heart, Users, CheckCircle, Trash2, Shield, CalendarCheck } from "lucide-react";
import { Appointment } from "../types";

interface AppointmentFormProps {
  prefilledReason: string;
  onClearPrefill: () => void;
}

export default function AppointmentForm({ prefilledReason, onClearPrefill }: AppointmentFormProps) {
  // Appointment state fields
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    timeSlot: "10:30 AM",
    reason: "General Cardiology Consultation",
    type: "in-person" as "in-person" | "teleconsult",
  });

  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [justBooked, setJustBooked] = useState<Appointment | null>(null);
  const [dateError, setDateError] = useState("");

  const timeSlots = [
    "10:00 AM", "10:15 AM", "10:30 AM", "10:45 AM",
    "11:00 AM", "11:15 AM", "11:30 AM", "11:45 AM",
    "12:00 PM", "12:15 PM", "12:30 PM", "12:45 PM"
  ];

  const cardiologyReasons = [
    "General Cardiology Consultation",
    "Coronary Angiogram & Angioplasty",
    "Pacemaker & ICD Implantation",
    "Congenital Device Closures (ASD/VSD/PDA)",
    "Modern Heart Failure Management",
    "Preventative Cardiology & Hypertension"
  ];

  // Retrieve saved bookings
  useEffect(() => {
    const saved = localStorage.getItem("dr_tariq_appointments");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse bookings:", err);
      }
    }
  }, []);

  // Update form if prefilledReason changes
  useEffect(() => {
    if (prefilledReason) {
      setFormData((prev) => ({ ...prev, reason: prefilledReason }));
    }
  }, [prefilledReason]);

  // Handle date safety check (Mon-Fri)
  const handleDateChange = (dateString: string) => {
    if (!dateString) {
      setFormData((prev) => ({ ...prev, date: "" }));
      setDateError("");
      return;
    }

    const selectedDate = new Date(dateString);
    const day = selectedDate.getDay(); // 0 is Sunday, 6 is Saturday

    if (day === 0 || day === 6) {
      setDateError("Dr. Tariq Rashid's consultation is available Monday to Friday. Please choose a weekday.");
      setFormData((prev) => ({ ...prev, date: "" }));
    } else {
      setDateError("");
      setFormData((prev) => ({ ...prev, date: dateString }));
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date) {
      setDateError("Please select a valid weekday (Monday to Friday) for consultation.");
      return;
    }

    const newBooking: Appointment = {
      id: "APT-" + Math.random().toString(36).substring(2, 9).toUpperCase(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      date: formData.date,
      timeSlot: formData.timeSlot,
      reason: formData.reason,
      type: formData.type,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem("dr_tariq_appointments", JSON.stringify(updatedBookings));
    setJustBooked(newBooking);

    // Reset fields (except contact stuff for ease)
    setFormData((prev) => ({
      ...prev,
      date: "",
      timeSlot: "10:30 AM",
    }));
    onClearPrefill();
  };

  const handleDeleteBooking = (id: string) => {
    const filtered = bookings.filter((b) => b.id !== id);
    setBookings(filtered);
    localStorage.setItem("dr_tariq_appointments", JSON.stringify(filtered));
    if (justBooked?.id === id) setJustBooked(null);
  };

  // Build the dynamic WhatsApp URL
  const getWhatsAppLink = (booking: Appointment) => {
    const typeLabel = booking.type === "in-person" ? "In-Person Clinic Visit" : "Teleconsultation";
    const message = `Hello Dr. Tariq Rashid's Clinic,\n\nI have scheduled an appointment on your portal:\n• *Appointment ID:* ${booking.id}\n• *Patient Name:* ${booking.name}\n• *Preferred Date:* ${booking.date}\n• *Preferred Time:* ${booking.timeSlot}\n• *Consultation Type:* ${typeLabel}\n• *Reason for Consultation:* ${booking.reason}\n• *Contact Phone:* ${booking.phone}\n\nPlease confirm availability for this slot. Thank you!`;
    return `https://wa.me/917051022389?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="booking-section" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
            ONLINE RECEPTION
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Schedule Your Cardiac Consultation
          </h2>
          <p className="text-slate-600 mt-3">
            Secure your target diagnostic time slot safely. If requested, instantly synchronize and confirm your appointment with Dr. Tariq Rashid's desk over WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Booking Form Card */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
              <CalendarCheck className="w-5.5 h-5.5 text-rose-600" />
              Patient Scheduling Portal
            </h3>

            {prefilledReason && (
              <div className="mb-6 p-3.5 bg-rose-50 border border-rose-150 rounded-xl flex items-center justify-between text-xs font-semibold text-rose-800">
                <span className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500 shrink-0 fill-rose-500" />
                  Requesting Procedure: <strong className="font-bold">{prefilledReason}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearPrefill}
                  className="text-rose-500 hover:text-rose-700 underline text-[10px] cursor-pointer"
                >
                  Change Reason
                </button>
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="patient-name" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Patient Full Name</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                    <input
                      id="patient-name"
                      type="text"
                      placeholder="e.g. Zahoor Ahmad"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="patient-phone" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Contact Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                    <input
                      id="patient-phone"
                      type="tel"
                      placeholder="e.g. 7051022389"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white text-sm"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Email (Optional) */}
                <div>
                  <label htmlFor="patient-email" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Email Address (Optional)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                    <input
                      id="patient-email"
                      type="email"
                      placeholder="e.g. zahoor@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white text-sm"
                    />
                  </div>
                </div>

                {/* Consultation Type */}
                <div>
                  <label htmlFor="consultation-type" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">In-Person or Teleconsultation</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: "in-person" })}
                      className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        formData.type === "in-person"
                          ? "bg-rose-600 border-rose-600 text-white shadow-xs"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      Hospital Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: "teleconsult" })}
                      className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        formData.type === "teleconsult"
                          ? "bg-rose-600 border-rose-600 text-white shadow-xs"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      Teleconsult
                    </button>
                  </div>
                </div>
              </div>

              {/* Reason list if not prefilled */}
              {!prefilledReason && (
                <div>
                  <label htmlFor="consultation-reason" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Primary Consultation Reason</label>
                  <select
                    id="consultation-reason"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white text-sm cursor-pointer"
                  >
                    {cardiologyReasons.map((reason, idx) => (
                      <option key={idx} value={reason}>{reason}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Preferred Date */}
                <div>
                  <label htmlFor="appointment-date" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Preferred Date (Mon–Fri)</label>
                  <input
                    id="appointment-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white text-sm"
                    required
                  />
                  {dateError && (
                    <p className="text-rose-600 text-[11px] font-semibold mt-1 leading-relaxed">
                      {dateError}
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label htmlFor="appointment-time" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Preferred Consultation Slot (10 AM - 1 PM)</label>
                  <select
                    id="appointment-time"
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white text-sm cursor-pointer"
                  >
                    {timeSlots.map((slot, idx) => (
                      <option key={idx} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-rose-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer active:scale-97 text-sm"
                >
                  Secure Appointment Request
                </button>
              </div>
            </form>

            <div className="mt-5 flex items-center gap-2 bg-slate-50 border border-slate-150 p-3.5 rounded-xl text-[11px] text-slate-500">
              <Shield className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>We follow strict confidentiality standards. Your medical reason guidelines are kept secure and shared exclusively with Dr. Tariq Rashid's personal clinical assistants.</span>
            </div>
          </div>

          {/* Bookings Tracker & WhatsApp Confirmation Desk */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick confirmation receipt */}
            {justBooked && (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl shadow-sm relative animate-scale-up">
                <h4 className="text-emerald-950 font-black text-sm flex items-center gap-2">
                  <CheckCircle className="w-5.5 h-5.5 text-emerald-600 shrink-0" />
                  Appointment Slot Reserved!
                </h4>
                <p className="text-xs text-emerald-800 mt-2 font-normal leading-relaxed">
                  Excellent, {justBooked.name}! Your slot is held. To guarantee immediate confirmation under clinical priority, click the WhatsApp action below to synchronize directly with Dr. Tariq's desk.
                </p>

                <div className="my-5 p-4 bg-white border border-emerald-100 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono">CONFIRMATION SLIP</p>
                  <p className="text-sm font-extrabold text-slate-950 mt-1">{justBooked.name}</p>
                  <div className="mt-2 text-xs space-y-1 text-slate-700">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{justBooked.date} ({justBooked.timeSlot})</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Heart className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{justBooked.reason}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{justBooked.phone}</span>
                    </p>
                  </div>
                </div>

                <a
                  href={getWhatsAppLink(justBooked)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold w-full py-3 px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-xs"
                >
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.665.989 3.3.15 5.352.151 5.4 0 9.794-4.393 9.798-9.793.001-2.617-1.015-5.077-2.863-6.926C17.085 4.739 14.621 3.722 12 3.722 6.6 3.722 2.206 8.113 2.202 13.513c-.001 1.97.512 3.896 1.488 5.617L2.73 22.315l3.917-.161zM17.7 14.5c-.312-.156-1.848-.912-2.134-1.017-.285-.105-.493-.156-.7.156-.207.312-.8 1.017-.981 1.225-.181.208-.363.234-.675.078-1.554-.778-2.615-1.341-3.662-3.15-.276-.474-.083-.73-.234-.882-.136-.135-.312-.364-.467-.546-.156-.182-.208-.312-.312-.52-.104-.208-.052-.39-.026-.546.026-.156.208-.494.312-.728.104-.234.13-.39.195-.52.065-.13.032-.26-.016-.364-.049-.104-.493-1.196-.675-1.638-.178-.427-.354-.368-.487-.375l-.416-.008c-.147 0-.386.052-.587.273s-.77.753-.77 1.836.787 2.133.897 2.28c.11.148 1.55 2.37 3.754 3.322.524.227 1.05.342 1.493.483.526.168.996.144 1.368.089.418-.062 1.848-.755 2.108-1.444.26-.69.26-1.288.182-1.416-.078-.128-.286-.208-.598-.364z"/>
                  </svg>
                  Confirm WhatsApp Priority Link
                </a>
              </div>
            )}

            {/* Current bookings roster */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/85">
              <h4 className="text-sm font-black text-slate-900 mb-4 flex items-center justify-between">
                <span>My Saved Bookings ({bookings.length})</span>
                {bookings.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.removeItem("dr_tariq_appointments");
                      setBookings([]);
                      setJustBooked(null);
                    }}
                    className="text-[10px] font-bold text-red-500 hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear All
                  </button>
                )}
              </h4>

              {bookings.length === 0 ? (
                <div className="text-center py-10">
                  <Calendar className="w-12 h-12 text-slate-300 mx-auto animate-pulse" />
                  <p className="text-slate-500 text-xs mt-3 font-medium">No appointments scheduled.</p>
                  <p className="text-slate-400 text-[10px] mt-1 font-normal">Your reservations will be listed here securely.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="border border-slate-150 p-4 rounded-2xl bg-slate-50 relative group transition-all duration-300 hover:border-rose-200"
                    >
                      <button
                        type="button"
                        onClick={() => handleDeleteBooking(booking.id)}
                        className="absolute top-3 right-3 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                        aria-label="Delete booking"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="mr-6">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-sm">
                            {booking.id}
                          </span>
                          <span
                            className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              booking.type === "in-person" ? "bg-amber-100 text-amber-800" : "bg-sky-100 text-sky-800"
                            }`}
                          >
                            {booking.type === "in-person" ? "Clinic" : "Video"}
                          </span>
                        </div>

                        <p className="text-xs font-bold text-slate-900 mt-2">{booking.name}</p>
                        <p className="text-xs text-rose-600 font-bold mt-1 inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{booking.date} @ {booking.timeSlot}</span>
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1 truncate">
                          Reason: {booking.reason}
                        </p>

                        <div className="mt-3.5 pt-3 border-t border-slate-150">
                          <a
                            href={getWhatsAppLink(booking)}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 flex items-center justify-center gap-1 py-1.5 bg-emerald-50 border border-emerald-100 rounded-lg"
                          >
                            Send Confirmation Over WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
