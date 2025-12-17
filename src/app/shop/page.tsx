'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Shop() {
  const products = [
    {
      id: 1,
      name: 'Brain Health Biscuits',
      slug: 'brain-health-biscuits',
      price: 899,
      description: 'Cognitive nourishment formulated for children with Brahmi, almonds, and walnuts',
      benefit: 'Brain Health',
      targetAudience: 'Children ages 4-12',
      packSize: '30 biscuits',
      ingredients: ['Brahmi', 'Almonds', 'Walnuts', 'Flaxseeds']
    },
    {
      id: 2,
      name: 'Bone Health Biscuits',
      slug: 'bone-health-biscuits',
      price: 899,
      description: 'Structural support for adults with calcium-rich millets and sesame seeds',
      benefit: 'Bone Health',
      targetAudience: 'Adults ages 25-65',
      packSize: '30 biscuits',
      ingredients: ['Calcium-rich millets', 'Sesame seeds', 'Dried figs', 'Almonds']
    },
    {
      id: 3,
      name: 'Heart Health Biscuits',
      slug: 'heart-health-biscuits',
      price: 899,
      description: 'Cardiovascular support with oats, flaxseeds, and heart-healthy walnuts',
      benefit: 'Heart Health',
      targetAudience: 'Adults ages 30-70',
      packSize: '30 biscuits',
      ingredients: ['Oats', 'Flaxseeds', 'Walnuts', 'Cinnamon']
    },
    {
      id: 4,
      name: 'Gut Health Biscuits',
      slug: 'gut-health-biscuits',
      price: 999,
      description: 'Digestive harmony with probiotics, ginger, and fennel for microbiome balance',
      benefit: 'Gut Health',
      targetAudience: 'Adults ages 18-65',
      packSize: '30 biscuits',
      ingredients: ['Probiotic cultures', 'Ginger', 'Fennel', 'Whole grains']
    },
    {
      id: 5,
      name: 'Hormonal Balance Biscuits',
      slug: 'hormonal-balance-biscuits',
      price: 1099,
      description: 'Endocrine support for women with Shatavari, Ashwagandha, and Saffron',
      benefit: 'Hormonal Balance',
      targetAudience: 'Women ages 18-50',
      packSize: '30 biscuits',
      ingredients: ['Shatavari', 'Ashwagandha', 'Saffron', 'Dong Quai']
    },
    {
      id: 6,
      name: 'Complete Wellness Collection',
      slug: 'complete-wellness-collection',
      price: 4499,
      description: 'All five functional formulations for comprehensive daily nourishment',
      benefit: 'Complete Wellness',
      targetAudience: 'All adults',
      packSize: '150 biscuits (30 of each)',
      ingredients: ['All functional ingredients', 'Comprehensive formulation', 'Full spectrum support']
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
            Functional Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Each formulation is crafted with intention, combining ancestral wisdom with 
            scientific validation to support specific aspects of your wellbeing.
          </motion.p>
        </header>

        {/* Filter Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-6 py-2 bg-espresso text-linen font-sans text-sm uppercase tracking-wider">
              All Products
            </button>
            <button className="px-6 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors">
              Brain Health
            </button>
            <button className="px-6 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors">
              Bone Health
            </button>
            <button className="px-6 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors">
              Heart Health
            </button>
            <button className="px-6 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors">
              Gut Health
            </button>
            <button className="px-6 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors">
              Hormonal Balance
            </button>
          </div>
        </motion.section>

        {/* Products Grid */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1, ease: 'easeOut' }}
                className="border border-border hover:border-muted-gold transition-colors duration-300"
              >
                <div className="p-6">
                  {/* Product Image Placeholder */}
                  <div className="bg-muted aspect-square flex items-center justify-center mb-6">
                    <span className="text-muted-foreground font-sans">Product Image</span>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-sans text-muted-foreground uppercase tracking-wider">
                        {product.benefit}
                      </span>
                      <h3 className="text-xl font-serif font-medium text-espresso mt-1">
                        {product.name}
                      </h3>
                    </div>

                    <p className="text-sm font-sans text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-sans">
                        <span className="text-muted-foreground">Pack Size:</span>
                        <span className="text-espresso">{product.packSize}</span>
                      </div>
                      <div className="flex justify-between text-sm font-sans">
                        <span className="text-muted-foreground">Target:</span>
                        <span className="text-espresso">{product.targetAudience}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-serif font-medium text-espresso">
                          ₹{product.price}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <button className="w-full px-4 py-2 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors">
                          Add to Cart
                        </button>
                        <Link
                          href={`/products/${product.slug}`}
                          className="block w-full px-4 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Collection Information */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="bg-secondary p-8 lg:p-12">
            <h2 className="text-3xl font-serif font-medium text-espresso mb-6 text-center">
              Our Commitment to Quality
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                  Scientific Validation
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  Each formulation is backed by peer-reviewed research and validated 
                  through rigorous testing protocols.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                  Pure Ingredients
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  We source only the highest quality ingredients, ensuring purity, 
                  potency, and sustainability in every batch.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                  Crafted with Care
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  Our biscuits are crafted in small batches to maintain quality and 
                  ensure the integrity of our functional formulations.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Subscription CTA */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: 'easeOut' }}
          className="text-center py-12 border-t border-border"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
            Subscribe & Save
          </h2>
          <p className="text-lg font-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our subscription service and receive regular deliveries of your 
            favorite functional biscuits. Enjoy convenience, savings, and never 
            run out of your daily nourishment.
          </p>
          <button className="px-10 py-4 bg-muted-gold text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300">
            Learn About Subscriptions
          </button>
        </motion.section>
      </motion.div>
    </AppShell>
  );
}