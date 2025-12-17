'use client';

import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function About() {
  return (
    <AppShell>
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <header className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl md:text-6xl font-serif font-medium text-espresso mb-6"
          >
            About Harvest Bites
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Founded on the principle that health is achieved through daily nourishment, 
              not through intervention.
          </motion.p>
        </header>

        {/* Our Story */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-6">
            Our Story
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Harvest Bites was born from a simple observation: in our pursuit of optimal health, 
                we have become disconnected from the fundamental truth that wellness is built daily, 
                through the foods we choose to nourish our bodies.
              </p>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Our founders, with backgrounds in nutritional science and traditional food systems, 
                recognized the need for functional foods that bridge ancestral wisdom with modern 
                understanding. They believed that the most powerful health solutions are often the 
                simplest—those that work in harmony with our body's natural wisdom.
              </p>
            </div>
            <div className="bg-muted aspect-square flex items-center justify-center">
              <span className="text-muted-foreground font-sans">Founder Image</span>
            </div>
          </div>
        </motion.section>

        {/* Our Mission */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-6">
            Our Mission
          </h2>
          <div className="bg-secondary p-8 lg:p-12">
            <p className="text-xl font-sans text-espresso leading-relaxed text-center">
              To create functional foods that honor traditional wisdom while embracing 
              scientific innovation, making daily nourishment a joyful ritual rather than 
              a burdensome obligation.
            </p>
          </div>
        </motion.section>

        {/* Our Values */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-8">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Integrity
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                We are uncompromising in our commitment to quality. Every ingredient is 
                sourced with care, every formulation is backed by science, and every product 
                is crafted with intention.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Tradition
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                We honor the wisdom of generations who understood that food is medicine. 
                Our formulations draw from traditional food systems that have sustained 
                human health for centuries.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Innovation
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                While we respect tradition, we embrace innovation. We work with scientists 
                and researchers to validate traditional wisdom and create formulations 
                that meet modern health challenges.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Accessibility
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Health should not be a luxury. We create functional foods that are 
                accessible, convenient, and integrate seamlessly into daily life, 
                making wellness achievable for everyone.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Our Process */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-8">
            Our Process
          </h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-espresso text-linen flex items-center justify-center font-serif text-xl">
                1
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Research & Development
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  Our journey begins with extensive research into traditional ingredients 
                  and their functional benefits. We collaborate with nutrition scientists 
                  and food technologists to develop formulations that are both effective 
                  and enjoyable.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-espresso text-linen flex items-center justify-center font-serif text-xl">
                2
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Ingredient Sourcing
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  We source our ingredients from trusted farmers and suppliers who share 
                  our commitment to quality and sustainability. Each ingredient is carefully 
                  selected for its purity, potency, and functional properties.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-espresso text-linen flex items-center justify-center font-serif text-xl">
                3
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Crafting & Testing
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  Our products are crafted in small batches to ensure quality and consistency. 
                  Each batch undergoes rigorous testing for safety, efficacy, and taste.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-espresso text-linen flex items-center justify-center font-serif text-xl">
                4
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Community Feedback
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  We listen to our community and continuously refine our formulations based 
                  on their experiences and feedback. Our customers are partners in our 
                  mission to make functional nourishment accessible to all.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Our Commitment */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-6">
            Our Commitment
          </h2>
          <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-6">
            At Harvest Bites, we are committed to creating products that make a meaningful 
            difference in people's lives. We believe that true health is achieved not through 
            quick fixes or interventions, but through daily, intentional choices that nourish 
            the body and honor its natural wisdom.
          </p>
          <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-6">
            Every biscuit we create is a testament to this commitment—crafted with care, 
            backed by science, and designed to integrate seamlessly into your daily ritual. 
            We invite you to join us in reimagining health through the simple, profound act 
            of daily nourishment.
          </p>
          <p className="text-lg font-sans text-muted-foreground leading-relaxed italic">
            Welcome to Harvest Bites—where every bite is an investment in your wellbeing.
          </p>
        </motion.section>
      </motion.article>
    </AppShell>
  );
}