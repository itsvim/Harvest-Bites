'use client';

import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Philosophy() {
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
            Our Philosophy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Health is not achieved through intervention, but through daily nourishment. 
            This principle guides everything we create at Harvest Bites.
          </motion.p>
        </header>

        {/* Main Content */}
        <div className="space-y-12">
          {/* Section 1: The Foundation */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-medium text-espresso">
              The Foundation of Functional Nourishment
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              In our modern pursuit of wellness, we have often overlooked the most fundamental truth: 
              health is built daily, through the foods we choose to nourish our bodies. At Harvest Bites, 
              we return to this essential understanding, creating functional foods that work in harmony 
              with our biological design rather than against it.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Our approach is rooted in the wisdom of generations who understood that food is not merely 
              fuel, but information—every bite communicates with our cells, influencing everything from 
              cognitive function to immune response. This is why we are meticulous about every ingredient 
              that enters our formulations.
            </p>
          </motion.section>

          {/* Section 2: Ancestral Wisdom */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-medium text-espresso">
              Ancestral Wisdom, Modern Understanding
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              The ingredients that form the foundation of Harvest Bites are not chosen by chance. 
              Millets, ancient grains that have sustained civilizations for millennia, represent our 
              commitment to nutritional wisdom that has stood the test of time. These remarkable grains 
              offer complex carbohydrates, essential minerals, and unique phytonutrients that support 
              comprehensive health.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              We honor traditional knowledge while embracing contemporary scientific validation. 
              Each ingredient in our formulations has been studied not just for its nutritional profile, 
              but for its functional benefits—how it actively contributes to specific health outcomes 
              when consumed consistently as part of a daily ritual.
            </p>
          </motion.section>

          {/* Section 3: The Ritual of Nourishment */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-medium text-espresso">
              The Ritual of Nourishment
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              In our fast-paced world, we have lost the sacred practice of mindful nourishment. 
              Meals have become transactions rather than rituals, and we have disconnected from the 
              profound relationship between what we consume and how we feel. Harvest Bites seeks to 
              restore this connection through the simple, daily act of enjoying a functional biscuit.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Each biscuit is designed to be more than nutrition—it is an invitation to pause, 
              to be present, and to nourish not just the body but the spirit. This moment of 
              intentional consumption becomes a daily anchor, reminding us that caring for ourselves 
              is not a luxury but a necessity.
            </p>
          </motion.section>

          {/* Section 4: Scientific Authority */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-medium text-espresso">
              Scientific Authority Without Compromise
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Our commitment to scientific integrity means that every claim we make about our products 
              is supported by rigorous research. We work with nutrition scientists, food technologists, 
              and medical researchers to ensure that our formulations deliver on their functional promises.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              However, we refuse to reduce our products to mere biochemical compounds. The science 
              validates what traditional wisdom has long known—that food, when properly prepared and 
              consumed with intention, has the power to transform health. We bridge these worlds, 
              creating products that are both scientifically validated and deeply respectful of 
              traditional food wisdom.
            </p>
          </motion.section>

          {/* Section 5: The Future of Nourishment */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-medium text-espresso">
              The Future of Nourishment
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              As we look toward the future of food and health, we see a return to principles that 
              have sustained humanity for generations—real ingredients, mindful preparation, and 
              the understanding that health is built daily, through consistent, nourishing choices.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Harvest Bites represents this future—a future where functional foods are not exotic 
              or complicated, but familiar and accessible. Where the wisdom of our ancestors informs 
              the innovations of today, and where daily nourishment becomes a joyful ritual rather 
              than a burdensome obligation.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed italic">
              This is our commitment: to create foods that honor tradition while embracing innovation, 
              that nourish the body while respecting the planet, and that remind us daily that the 
              path to health is paved with mindful, intentional choices.
            </p>
          </motion.section>
        </div>

        {/* Film Placeholder */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
          className="mt-20 mb-16"
        >
          <div className="bg-muted aspect-video flex items-center justify-center">
            <span className="text-muted-foreground font-sans">Film: Our Harvest Story</span>
          </div>
        </motion.section>
      </motion.article>
    </AppShell>
  );
}