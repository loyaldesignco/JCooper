import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Calendar, Share2, Bookmark } from 'lucide-react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { articles } from '../data/articles';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const ArticleDetailPage = () => {
  const { id } = useParams();
  const article = articles.find(a => a.id === id);

  if (!article) {
    return <Navigate to="/university" replace />;
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-8">
        <Link to="/university" className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-navy transition-colors mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-sans font-bold uppercase tracking-[0.3em]">Back to University</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 text-xs font-sans text-luxury-gold uppercase tracking-[0.3em] mb-6">
            <span className="px-3 py-1 bg-luxury-navy text-white font-bold">{article.category}</span>
            <span className="w-8 h-[1px] bg-luxury-stone" />
            <div className="flex items-center gap-1"><Calendar size={12} /> {article.date}</div>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-luxury-navy mb-10 leading-tight italic">
            {article.title.split(':').length > 1 ? (
              <>
                {article.title.split(':')[0]}: <br />
                <span className="not-italic font-normal">{article.title.split(':')[1]}</span>
              </>
            ) : (
              article.title
            )}
          </h1>

          <div className="aspect-video overflow-hidden mb-16 grayscale hover:grayscale-0 transition-all duration-1000">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid lg:grid-cols-[1fr_200px] gap-16">
            <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:italic prose-headings:text-luxury-navy prose-blockquote:border-luxury-gold prose-blockquote:bg-luxury-stone/20 prose-blockquote:p-8 prose-blockquote:italic prose-blockquote:text-luxury-navy prose-th:bg-luxury-navy prose-th:text-white prose-th:p-4 prose-td:p-4 prose-td:border-b prose-td:border-luxury-stone/20">
              <p className="text-2xl font-sans font-light text-luxury-navy/80 leading-relaxed mb-12 border-l-4 border-luxury-gold pl-8 italic">
                {article.excerpt}
              </p>
              
              <div className="space-y-8 text-luxury-charcoal/70 font-sans font-light text-lg leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {article.content}
                </ReactMarkdown>
                
                <div className="bg-luxury-stone/30 p-10 border border-luxury-stone mt-16">
                  <h4 className="text-xl font-serif text-luxury-navy mb-4 italic">Need Expert Guidance?</h4>
                  <p className="text-sm mb-8">
                    Our executive team is available to discuss how these insights apply to your specific property. 
                    We provide bespoke consulting for boards and owners across the five boroughs.
                  </p>
                  <Link 
                    to="/inquire" 
                    className="inline-block px-8 py-3 bg-luxury-navy text-white font-sans font-bold text-xs uppercase tracking-[0.3em] hover:bg-luxury-gold transition-all"
                  >
                    Contact an Advisor
                  </Link>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-32 space-y-12">
                <div>
                  <h4 className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-6">Tools</h4>
                  <div className="flex flex-col gap-4">
                    <button className="flex items-center gap-3 text-luxury-navy/60 hover:text-luxury-gold transition-colors text-xs font-sans uppercase tracking-widest">
                      <Share2 size={14} /> Share
                    </button>
                    <button className="flex items-center gap-3 text-luxury-navy/60 hover:text-luxury-gold transition-colors text-xs font-sans uppercase tracking-widest">
                      <Bookmark size={14} /> Save
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold mb-6">Category</h4>
                  <p className="text-sm font-serif text-luxury-navy italic">{article.category} Insights</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
