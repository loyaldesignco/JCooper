import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Send, Building2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const ProposalPage = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-luxury-stone flex items-center justify-center px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 text-center shadow-2xl border border-luxury-stone"
        >
          <div className="w-20 h-20 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="text-luxury-gold" size={40} />
          </div>
          <h2 className="text-3xl font-serif text-luxury-navy mb-4">Proposal Received.</h2>
          <p className="text-luxury-charcoal/60 font-sans font-light mb-10 leading-relaxed">
            Thank you for your inquiry. Our executive team will review your requirements and provide a bespoke proposal within 48 hours.
          </p>
          <Link 
            to="/" 
            className="inline-block w-full py-4 bg-luxury-navy text-white font-sans font-bold text-xs uppercase tracking-[0.4em] hover:bg-luxury-gold transition-all"
          >
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-stone pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-navy transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em]">Return to Home</span>
        </Link>

        <div className="mb-16">
          <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
            Request for Proposal
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-luxury-navy mb-8 italic">
            Bespoke <br />
            <span className="not-italic font-normal">Management Solutions.</span>
          </h1>
          <p className="text-luxury-charcoal/60 text-lg font-sans font-light leading-relaxed max-w-2xl">
            Please provide the details of your property below. Our team will conduct a comprehensive analysis to develop a management strategy tailored to your building's unique requirements.
          </p>
        </div>

        <div className="bg-white p-12 md:p-16 shadow-2xl border border-luxury-stone">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Service Type */}
            <div className="space-y-3">
              <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                What service do you need a proposal for? <span className="text-red-500">*</span>
              </label>
              <input 
                required
                type="text" 
                className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                placeholder="e.g. Full-Service Property Management" 
              />
            </div>

            {/* Name Row */}
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="Type your first name" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="Type your last name" 
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-3">
              <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                Email <span className="text-red-500">*</span>
              </label>
              <input 
                required
                type="email" 
                className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                placeholder="Type your email" 
              />
            </div>

            {/* Location Row */}
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  City <span className="text-red-500">*</span>
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="e.g. New York" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  State/Province <span className="text-red-500">*</span>
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="e.g. NY" 
                />
              </div>
            </div>

            {/* Property Row */}
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  Property Name <span className="text-red-500">*</span>
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="Building name or address" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input 
                  required
                  type="tel" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="Type your phone number" 
                />
              </div>
            </div>

            {/* Units and Building Type */}
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  Number of Units
                </label>
                <input 
                  type="number" 
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm" 
                  placeholder="e.g. 150" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                  Building Type <span className="text-red-500">*</span>
                </label>
                <select 
                  required
                  className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm appearance-none"
                >
                  <option value="">Select Building Type</option>
                  <option value="coop">Co-op</option>
                  <option value="condo">Condo</option>
                  <option value="rental">Rental</option>
                  <option value="commercial">Commercial</option>
                  <option value="mixed">Mixed-Use</option>
                </select>
              </div>
            </div>

            {/* Current Customer */}
            <div className="space-y-4">
              <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                Are you a current Jordan Cooper customer? <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-8">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="current_customer" value="yes" className="w-4 h-4 accent-luxury-gold" />
                  <span className="text-xs font-sans uppercase tracking-widest text-luxury-charcoal/60 group-hover:text-luxury-navy transition-colors">Yes</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="current_customer" value="no" className="w-4 h-4 accent-luxury-gold" />
                  <span className="text-xs font-sans uppercase tracking-widest text-luxury-charcoal/60 group-hover:text-luxury-navy transition-colors">No</span>
                </label>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-3">
              <label className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea 
                required
                rows={4} 
                className="w-full bg-transparent border-b border-luxury-navy/20 py-4 focus:border-luxury-gold outline-none transition-all font-sans text-sm resize-none" 
                placeholder="Tell us about your building's specific needs..."
              ></textarea>
            </div>

            {/* SMS Consent */}
            <div className="space-y-4 pt-4">
              <label className="flex items-start gap-4 cursor-pointer group">
                <input type="checkbox" className="mt-1 w-4 h-4 accent-luxury-gold" />
                <span className="text-[9px] font-sans text-luxury-charcoal/60 leading-relaxed uppercase tracking-wider group-hover:text-luxury-navy transition-colors">
                  By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. You can reply STOP to opt-out of further messaging.
                </span>
              </label>
            </div>

            <button 
              type="submit"
              className="w-full bg-luxury-navy text-white py-6 font-sans font-bold text-xs uppercase tracking-[0.4em] hover:bg-luxury-gold transition-all flex items-center justify-center gap-4 group"
            >
              Request Proposal
              <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
