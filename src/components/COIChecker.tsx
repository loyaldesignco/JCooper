import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShieldCheck, FileText, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const COI_DATA: Record<string, string> = {
  "Appliance Delivery (non-installed)": "Requirements: Standard Vendor COI, Workers' Compensation.",
  "Awning / Exterior Signage Installation": "Requirements: Sign Contractor COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Bathroom Renovation": "Requirements: General Contractor COI, ACORD 855 NY Addendum, Licensed Master Plumber (LMP) COI, LMP License Copy, Workers' Compensation.",
  "Bathtub / Sink Reglazing": "Requirements: Vendor COI, Workers' Compensation.",
  "Boiler / Hot Water Work": "Requirements: HVAC/Mechanical Contractor COI, ACORD 855 NY Addendum, DOB Boiler Specialty License, Workers' Compensation.",
  "Cable / Internet / Satellite Installation": "Requirements: Telecom Vendor COI, Workers' Compensation.",
  "Central HVAC / Mini-Split Work": "Requirements: HVAC Contractor COI, ACORD 855 NY Addendum, EPA Refrigerant Certification, Workers' Compensation.",
  "Commercial Kitchen Exhaust / Duct Cleaning": "Requirements: FDNY-Certified Vendor COI, Workers' Compensation.",
  "Deep Cleaning Service": "Requirements: Cleaning Vendor COI, Workers' Compensation.",
  "Dishwasher Installation": "Requirements: Licensed Master Plumber (LMP) COI, LMP License Copy, Workers' Compensation.",
  "Drop Ceiling Installation": "Requirements: General Contractor COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Electrical Work (outlets, fixtures, rewiring)": "Requirements: Licensed Electrician COI, ACORD 855 NY Addendum, Electrician License Copy, Workers' Compensation.",
  "Elevator Work": "Requirements: Elevator Contractor COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Fire Alarm System Installation / Servicing": "Requirements: FDNY-Approved Fire Alarm Vendor COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Fire Sprinkler / Standpipe Work": "Requirements: Master Fire Suppression Piping Contractor (MFSPC) COI, ACORD 855 NY Addendum, License Copy, Workers' Compensation.",
  "Flooring Installation (wood, tile, vinyl, carpet)": "Requirements: Flooring Contractor COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Furniture Delivery (large / oversized)": "Requirements: Moving/Delivery COI, Workers' Compensation.",
  "Glass / Storefront Replacement": "Requirements: Glazier COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Grease Trap Cleaning": "Requirements: Liquid Waste Transporter COI, DEC Permit, Workers' Compensation.",
  "Intercom / Security / Camera Installation": "Requirements: Low Voltage/Security Vendor COI, Workers' Compensation.",
  "Junk Removal": "Requirements: Rubbish Removal COI, Workers' Compensation.",
  "Kitchen Renovation": "Requirements: General Contractor COI, ACORD 855 NY Addendum, Licensed Master Plumber (LMP) COI, Licensed Electrician COI, Workers' Compensation.",
  "Landscaping / Exterior Grounds Work": "Requirements: Landscaper COI, Workers' Compensation.",
  "Lighting Fixture Installation": "Requirements: Licensed Electrician COI, Workers' Compensation.",
  "Locksmith Work": "Requirements: Locksmith COI, Workers' Compensation.",
  "Millwork / Custom Carpentry": "Requirements: Carpenter COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Move-In": "Requirements: Moving Company COI naming Owner/Management as Additional Insured, Workers' Compensation.",
  "Move-Out": "Requirements: Moving Company COI naming Owner/Management as Additional Insured, Workers' Compensation.",
  "Painting": "Requirements: Painter COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Pest Control / Extermination": "Requirements: Exterminator COI, DEC Pesticide Applicator License, Workers' Compensation.",
  "Piano Moving": "Requirements: Specialty Mover COI, Workers' Compensation.",
  "Plumbing Repair (faucets, toilets, leaks)": "Requirements: Licensed Master Plumber (LMP) COI, ACORD 855 NY Addendum, LMP License Copy, Workers' Compensation.",
  "Refrigerator Delivery / Replacement": "Requirements: Vendor COI, Workers' Compensation. If connecting an ice maker/water line: Licensed Master Plumber (LMP) COI and License Copy.",
  "Safe / Vault Installation": "Requirements: Specialty Rigger/Mover COI, Workers' Compensation.",
  "Shelving / Built-In Installation": "Requirements: Carpenter/Handyman COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Stove Repair": "Requirements: Appliance Repair COI, Workers' Compensation. If Gas and line disconnection is required: Licensed Master Plumber (LMP) COI and License Copy. If Electric: No plumber required.",
  "Stove Replacement": "Requirements: Delivery COI, Workers' Compensation. If Gas: Licensed Master Plumber (LMP) COI and License Copy. If Electric: No plumber required.",
  "Trash Compactor Repair / Replacement": "Requirements: Mechanical Vendor COI, ACORD 855 NY Addendum, Workers' Compensation.",
  "Wall-Mounting (TVs, artwork, mirrors)": "Requirements: Handyman/Contractor COI, Workers' Compensation.",
  "Washer / Dryer Installation": "Requirements: Delivery COI, Workers' Compensation. If Gas Dryer or connecting Washer hoses: Licensed Master Plumber (LMP) COI and License Copy. If Electric Dryer: Licensed Electrician COI.",
  "Water Tank Cleaning / Maintenance": "Requirements: Water Tank Vendor COI, ACORD 855 NY Addendum, DOH Certifications, Workers' Compensation.",
  "Window Air Conditioner Installation or Removal": "Requirements: Contractor COI, Workers' Compensation.",
  "Window Treatment Installation (shades, blinds, curtains)": "Requirements: Installer COI, Workers' Compensation."
};

export const COIChecker = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('');

  const requirements = selectedCategory ? COI_DATA[selectedCategory] : '';

  return (
    <div className="min-h-screen bg-luxury-stone pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-navy transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-sans font-bold uppercase tracking-[0.3em]">Return to Home</span>
        </Link>

        <div className="mb-20">
          <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
            Compliance & Operations
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-luxury-navy mb-8 italic">
            COI & <br />
            <span className="not-italic font-normal">Compliance Tool.</span>
          </h1>
          <p className="text-luxury-charcoal/60 text-lg font-sans font-light leading-relaxed max-w-2xl">
            Select a work category to view exact insurance requirements.
          </p>
        </div>

        <div className="bg-white border border-luxury-stone p-8 md:p-12 mb-12 shadow-sm">
          <div className="mb-12 p-6 bg-luxury-navy text-white text-xs border-l-4 border-luxury-gold">
            <h5 className="font-bold uppercase tracking-widest mb-2">Insurance Policy Reminder</h5>
            <p className="font-light italic opacity-80 leading-relaxed">
              All Certificates of Insurance (COI) MUST match the sample provided by the building's insurance broker. Specifically, the **Certificate Holder**, **Description of Operations**, and **Insurance Limits** must correspond exactly to the sample provided to you by management.
            </p>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy block">
              Work Category
            </label>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-transparent border-b border-luxury-navy/20 py-4 pr-10 focus:border-luxury-gold outline-none transition-all font-sans text-lg appearance-none cursor-pointer"
              >
                <option value="" disabled>Select a work type...</option>
                {Object.keys(COI_DATA).sort().map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-luxury-gold">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white border border-luxury-stone p-10 flex flex-col md:flex-row gap-8 shadow-sm"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-8">
                  <ShieldCheck className="text-luxury-gold" size={24} />
                  <div>
                    <h3 className="text-luxury-gold text-xs font-sans font-bold uppercase tracking-[0.2em]">Selected Category</h3>
                    <p className="text-xl font-serif text-luxury-navy italic">{selectedCategory}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <FileText className="text-luxury-gold mt-1 shrink-0" size={18} />
                    <div>
                      <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-luxury-navy mb-2">Requirements</h4>
                      <p className="text-lg font-sans text-luxury-charcoal font-light leading-relaxed">
                        {requirements}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:w-px bg-luxury-stone/50 hidden md:block" />

              <div className="md:max-w-xs space-y-4">
                <p className="text-[10px] font-sans text-luxury-charcoal/40 uppercase tracking-widest leading-relaxed">
                  These requirements are mandatory before any vendor can enter the premises or commence work. Please email all documents to management for final approval.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
