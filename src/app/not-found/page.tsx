'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function NotFound() {
  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-4xl mx-auto"
      >
        <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl mx-auto"
          >
            <h1 className="text-6xl md:text-8xl font-serif font-medium text-espresso mb-6">
              404
            </h1>
            
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-espresso mb-6">
              Page Not Found
            </h2>
            
            <p className="text-lg font-sans text-muted-foreground mb-8 leading-relaxed">
              It appears the page you're seeking has wandered from our wellness sanctuary. 
              This sometimes happens on the journey to balanced living.
            </p>
            
            <div className="space-y-4">
              <p className="text-base font-sans text-muted-foreground">
                You might have been looking for:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/"
                  className="px-8 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
                >
                  Return Home
                </Link>
                <Link
                  href="/shop"
                  className="px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors"
                >
                  Explore Products
                </Link>
                <Link
                  href="/benefits"
                  className="px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors"
                >
                  Learn About Benefits
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mt-16"
        >
          <div className="bg-secondary p-8 lg:p-12 text-center">
            <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
              Need Assistance Finding Your Way?
            </h2>
            <p className="text-lg font-sans text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              Our wellness concierge is available to help you navigate our offerings 
              and find the perfect products for your wellness journey.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300"
            >
              Contact Concierge
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-16 text-center"
        >
          <p className="text-sm font-sans text-muted-foreground">
            If you believe this is an error on our part, please{' '}
            <Link href="/contact" className="text-espresso hover:text-muted-gold transition-colors">
              let us know
            </Link>{' '}
            so we can guide you back to your path.
          </p>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}