'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Home() {
  return (
    <AppShell>
      {/* Hero Section */}
      <section className="min-h-[70vh] flex items-center justify-center text-center px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-espresso mb-8 leading-tight">
            Nourishment as
            <br />
            <span className="text-muted-gold">Daily Ritual</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="text-xl md:text-2xl font-sans text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Harvest Bites reimagines functional nourishment through the timeless wisdom of ancestral ingredients. 
            Each biscuit is a testament to the belief that true health emerges from daily, intentional care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              href="/benefits"
              className="px-10 py-4 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
            >
              Discover Our Philosophy
            </Link>
            <Link
              href="/shop"
              className="px-10 py-4 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300"
            >
              Explore Collection
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Philosophy Preview */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: 'easeOut' }}
        className="mb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-espresso">
              Modern Heritage
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              We bridge ancestral wisdom with contemporary understanding. Our formulations draw from 
              generations of knowledge about natural ingredients, validated by modern scientific 
              inquiry into their functional benefits.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Each Harvest Bites product represents a commitment to purity, potency, and purpose. 
              We believe that the most profound health solutions are often the simplest—those that 
              work in harmony with our body's natural wisdom.
            </p>
            <Link
              href="/philosophy"
              className="inline-block mt-6 text-sm font-sans text-espresso uppercase tracking-wider hover:text-muted-gold transition-colors"
            >
              Read Our Philosophy →
            </Link>
          </div>
          <div className="bg-muted aspect-square flex items-center justify-center">
            <span className="text-muted-foreground font-sans">Product Imagery</span>
          </div>
        </div>
      </motion.section>

      {/* Benefits Preview */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
        className="mb-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-6">
            Five Pillars of Nourishment
          </h2>
          <p className="text-lg font-sans text-muted-foreground max-w-2xl mx-auto">
            Each functional biscuit variant addresses specific aspects of health, creating a 
            comprehensive approach to daily wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { name: 'Brain', href: '/benefits/brain', description: 'Cognitive clarity for developing minds' },
            { name: 'Bone', href: '/benefits/bone', description: 'Structural integrity for adults' },
            { name: 'Heart', href: '/benefits/heart', description: 'Cardiovascular support' },
            { name: 'Gut', href: '/benefits/gut', description: 'Digestive harmony' },
            { name: 'Hormonal', href: '/benefits/hormonal', description: 'Balance for women' }
          ].map((benefit, index) => (
            <motion.div
              key={benefit.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 + index * 0.1, ease: 'easeOut' }}
              className="text-center p-6 border border-border hover:border-muted-gold transition-colors duration-300"
            >
              <Link href={benefit.href}>
                <h3 className="text-2xl font-serif font-medium text-espresso mb-3">
                  {benefit.name}
                </h3>
                <p className="text-sm font-sans text-muted-foreground">
                  {benefit.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/benefits"
            className="inline-block px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300"
          >
            Explore All Benefits
          </Link>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2, ease: 'easeOut' }}
        className="text-center py-20 border-t border-border"
      >
        <h2 className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-6">
          Begin Your Ritual
        </h2>
        <p className="text-lg font-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join those who have discovered the profound impact of daily, intentional nourishment. 
          Your journey toward balanced wellness starts with a single, mindful bite.
        </p>
        <Link
          href="/shop"
          className="inline-block px-12 py-4 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
        >
          Shop Collection
        </Link>
      </motion.section>
    </AppShell>
  );
}