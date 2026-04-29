import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Phone, Mail, MapPin, Instagram, Facebook, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ContactPage = () => {
  return (
    <div className="min-h-screen bg-luxury-stone pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-navy transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em]">Return to Home</span>
        </Link>

        <div className="grid lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
              Contact Us
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-luxury-navy mb-10 italic">
              Get in <br />
              <span className="not-italic font-normal">Touch.</span>
            </h1>
            <p className="text-luxury-charcoal/60 text-lg font-sans font-light leading-relaxed mb-16 max-w-md">
              Whether you are a resident, a board member, or a property owner, our team is here to provide the support and expertise you need.
            </p>

            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white flex items-center justify-center text-luxury-gold shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-luxury-navy mb-2">Executive Office</h4>
                  <p className="text-sm font-sans text-luxury-charcoal/60 leading-relaxed">
                    108-50 71st Ave<br />
                    Forest Hills, NY 11375
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white flex items-center justify-center text-luxury-gold shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-luxury-navy mb-2">Phone</h4>
                  <p className="text-sm font-sans text-luxury-charcoal/60">212-888-6100</p>
                  <p className="text-[10px] font-sans text-luxury-charcoal/40 uppercase tracking-widest mt-1">Mon — Fri: 9:00 AM – 5:00 PM EST</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white flex items-center justify-center text-luxury-gold shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-luxury-navy mb-2">Email</h4>
                  <p className="text-sm font-sans text-luxury-charcoal/60">info@jordancooper.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-luxury-navy/10 flex gap-8">
              <Instagram size={20} className="text-luxury-navy/40 hover:text-luxury-gold cursor-pointer transition-colors" />
              <Facebook size={20} className="text-luxury-navy/40 hover:text-luxury-gold cursor-pointer transition-colors" />
              <Mail size={20} className="text-luxury-navy/40 hover:text-luxury-gold cursor-pointer transition-colors" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-12 md:p-16 shadow-2xl border border-luxury-stone"
          >
            <form className="space-y-10">
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" placeholder="Johnathan Sterling" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" placeholder="j.sterling@residence.com" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Subject</label>
                <select className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm appearance-none">
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="resident">Resident Support</option>
                  <option value="proposal">Request Proposal</option>
                  <option value="billing">Billing & Payments</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-luxury-navy text-white py-6 font-sans font-bold text-xs uppercase tracking-[0.4em] hover:bg-luxury-gold transition-all flex items-center justify-center gap-4 group">
                Send Message
                <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
