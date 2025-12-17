'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Benefits() {
  const benefits = [
    {
      name: 'Brain Health',
      slug: 'brain',
      description: 'Formulated for children to support cognitive development and mental clarity',
      ingredients: ['Brahmi', 'Almonds', 'Walnuts', 'Flaxseeds'],
      benefits: ['Enhances memory', 'Improves concentration', 'Supports brain development'],
      targetAudience: 'Children ages 4-12'
    },
    {
      name: 'Bone Health',
      slug: 'bone',
      description: 'Crafted for adults to maintain structural integrity and bone density',
      ingredients: ['Calcium-rich millets', 'Sesame seeds', 'Dried figs', 'Almonds'],
      benefits: ['Strengthens bones', 'Improves density', 'Prevents degeneration'],
      targetAudience: 'Adults ages 25-65'
    },
    {
      name: 'Heart Health',
      slug: 'heart',
      description: 'Designed for adults to support cardiovascular function and circulation',
      ingredients: ['Oats', 'Flaxseeds', 'Walnuts', 'Cinnamon'],
      benefits: ['Supports heart function', 'Improves circulation', 'Maintains healthy cholesterol'],
      targetAudience: 'Adults ages 30-70'
    },
    {
      name: 'Gut Health',
      slug: 'gut',
      description: 'Created for adults to promote digestive harmony and microbiome balance',
      ingredients: ['Probiotic cultures', 'Ginger', 'Fennel', 'Whole grains'],
      benefits: ['Balances microbiome', 'Improves digestion', 'Enhances nutrient absorption'],
      targetAudience: 'Adults ages 18-65'
    },
    {
      name: 'Hormonal Balance',
      slug: 'hormonal',
      description: 'Specifically formulated for women to support endocrine harmony',
      ingredients: ['Shatavari', 'Ashwagandha', 'Saffron', 'Dong Quai'],
      benefits: ['Balances hormones', 'Reduces stress', 'Supports reproductive health'],
      targetAudience: 'Women ages 18-50'
    }
  ];

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <header className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl md:text-6xl font-serif font-medium text-espresso mb-6"
          >
            Functional Benefits
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Each Harvest Bites variant is carefully formulated to address specific aspects of health, 
            creating a comprehensive approach to daily wellness through functional nourishment.
          </motion.p>
        </header>

        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="bg-secondary p-8 lg:p-12">
            <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
              The Science of Functional Nourishment
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Our five functional pillars represent a holistic approach to health, addressing key 
              systems that work in harmony to support overall wellbeing. Each formulation is based 
              on both traditional wisdom and modern scientific research, ensuring that every biscuit 
              delivers meaningful functional benefits.
            </p>
          </div>
        </motion.section>

        {/* Benefits Grid */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1, ease: 'easeOut' }}
                className="border border-border hover:border-muted-gold transition-colors duration-300"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-serif font-medium text-espresso">
                      {benefit.name}
                    </h3>
                    <span className="text-sm font-sans text-muted-foreground bg-muted px-3 py-1">
                      {benefit.targetAudience}
                    </span>
                  </div>
                  
                  <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-6">
                    {benefit.description}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                        Key Ingredients
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {benefit.ingredients.map((ingredient, idx) => (
                          <span
                            key={idx}
                            className="text-sm font-sans text-muted-foreground bg-muted px-3 py-1"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                        Functional Benefits
                      </h4>
                      <ul className="space-y-1">
                        {benefit.benefits.map((benefitItem, idx) => (
                          <li key={idx} className="text-sm font-sans text-muted-foreground">
                            • {benefitItem}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={`/benefits/${benefit.slug}`}
                    className="inline-block mt-6 text-sm font-sans text-espresso uppercase tracking-wider hover:text-muted-gold transition-colors"
                  >
                    Learn More →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Scientific Approach */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-6">
            Our Scientific Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Research-Backed
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Each formulation is supported by peer-reviewed research and clinical studies 
                validating the functional benefits of our key ingredients.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Bioavailable
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Our ingredients are carefully processed to ensure maximum bioavailability, 
                allowing your body to absorb and utilize the nutrients effectively.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Synergistic
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Ingredients are combined to work synergistically, enhancing each other's 
                benefits and creating formulations greater than the sum of their parts.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: 'easeOut' }}
          className="text-center py-12 border-t border-border"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
            Begin Your Functional Journey
          </h2>
          <p className="text-lg font-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our collection and discover the functional biscuit that aligns with your 
            wellness goals. Each variant represents our commitment to making daily nourishment 
            both meaningful and enjoyable.
          </p>
          <Link
            href="/shop"
            className="inline-block px-10 py-4 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
          >
            Shop Collection
          </Link>
        </motion.section>
      </motion.div>
    </AppShell>
  );
}