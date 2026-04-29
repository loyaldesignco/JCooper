import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { articles, Article } from '../data/articles';
import { cn } from '../lib/utils';

export const UniversityPage = () => {
  const [filter, setFilter] = React.useState<'All' | 'Board' | 'Resident' | 'Owner'>('All');

  const filteredArticles = articles.filter(a => filter === 'All' || a.category === filter);

  return (
    <div className="min-h-screen bg-luxury-stone pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-navy transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-sans font-bold uppercase tracking-[0.3em]">Return to Home</span>
        </Link>

        <div className="mb-20">
          <span className="text-luxury-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-6 block">
            Jordan Cooper University
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-luxury-navy mb-8 italic">
            Knowledge is <br />
            <span className="not-italic font-normal">the Foundation.</span>
          </h1>
          <p className="text-luxury-charcoal/60 text-lg font-sans font-light leading-relaxed max-w-2xl">
            Our curated library of articles, guides, and insights designed to empower NYC residents, owners, and board members with the information they need to thrive.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-16 border-b border-luxury-navy/10 pb-8">
          {['All', 'Board', 'Resident', 'Owner'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-8 py-2 text-xs font-sans font-bold uppercase tracking-[0.2em] transition-all border",
                filter === f 
                  ? "bg-luxury-navy text-white border-luxury-navy" 
                  : "bg-transparent text-luxury-navy/40 border-transparent hover:text-luxury-navy"
              )}
            >
              {f === 'All' ? 'All Insights' : `${f} Insights`}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredArticles.map((article, i) => (
            <Link 
              key={article.id} 
              to={`/university/${article.id}`}
              className="block group"
            >
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-luxury-stone/50 overflow-hidden hover:shadow-2xl transition-all duration-500 h-full"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-luxury-navy text-luxury-gold text-[10px] font-sans font-bold uppercase tracking-widest">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-xs font-sans text-luxury-charcoal/40 uppercase tracking-widest mb-4">
                    <div className="flex items-center gap-1"><Calendar size={12} /> {article.date}</div>
                  </div>
                  <h3 className="text-2xl font-serif text-luxury-navy mb-4 group-hover:text-luxury-gold transition-colors leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-luxury-charcoal/60 text-sm font-sans font-light leading-relaxed mb-8 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-luxury-navy font-sans text-xs font-bold uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                    Read Article <ChevronRight size={14} className="text-luxury-gold" />
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
