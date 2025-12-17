'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function LandingPage() {
  return (
    <AppShell>
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-espresso mb-6 leading-tight">
            Health Through
            <br />
            <span className="text-muted-gold">Everyday Nourishment</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-lg md:text-xl font-sans text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Harvest Bites delivers functional nourishment through ancestral ingredients and time-honored wisdom. 
            Biscuits crafted for modern life, rooted in tradition.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/benefits"
              className="w-full sm:w-auto px-8 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300 text-center"
            >
              Explore Benefits
            </Link>
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300 text-center"
            >
              Begin Your Ritual
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
          className="mt-20 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-medium text-espresso">Five Pillars</h3>
              <p className="text-sm font-sans text-muted-foreground">
                Functional formulations for brain, bone, heart, gut, and hormonal health
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-medium text-espresso">Ancestral Wisdom</h3>
              <p className="text-sm font-sans text-muted-foreground">
                Crafted with millets and natural ingredients trusted for generations
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-medium text-espresso">Daily Ritual</h3>
              <p className="text-sm font-sans text-muted-foreground">
                Nourishment that integrates seamlessly into your everyday life
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}