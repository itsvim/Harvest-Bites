'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Products() {
  const productLines = [
    {
      name: 'Brain Health',
      slug: 'brain-health',
      description: 'Cognitive nourishment for developing minds',
      products: [
        {
          name: 'Brain Health Biscuits',
          price: 899,
          packSize: '30 biscuits',
          keyIngredients: ['Brahmi', 'Almonds', 'Walnuts', 'Flaxseeds']
        }
      ],
      scientificFocus: 'Supports cognitive development, memory retention, and focus in children',
      researchHighlights: [
        'Brahmi enhances memory and cognitive function',
        'Omega-3 fatty acids support neural development',
        'Vitamin E protects brain cells from oxidative stress'
      ]
    },
    {
      name: 'Bone Health',
      slug: 'bone-health',
      description: 'Structural integrity for adult maintenance',
      products: [
        {
          name: 'Bone Health Biscuits',
          price: 899,
          packSize: '30 biscuits',
          keyIngredients: ['Calcium-rich millets', 'Sesame seeds', 'Dried figs', 'Almonds']
        }
      ],
      scientificFocus: 'Maintains bone density, supports mineralization, prevents degeneration',
      researchHighlights: [
        'Calcium-rich millets provide bioavailable calcium',
        'Sesame seeds contain bone-supporting minerals',
        'Vitamin K aids calcium binding in bone matrix'
      ]
    },
    {
      name: 'Heart Health',
      slug: 'heart-health',
      description: 'Cardiovascular support for adult wellness',
      products: [
        {
          name: 'Heart Health Biscuits',
          price: 899,
          packSize: '30 biscuits',
          keyIngredients: ['Oats', 'Flaxseeds', 'Walnuts', 'Cinnamon']
        }
      ],
      scientificFocus: 'Supports healthy cholesterol, circulation, and cardiovascular function',
      researchHighlights: [
        'Beta-glucan helps maintain healthy cholesterol',
        'Omega-3s support cardiovascular health',
        'Antioxidants protect cardiovascular system'
      ]
    },
    {
      name: 'Gut Health',
      slug: 'gut-health',
      description: 'Digestive harmony for microbiome balance',
      products: [
        {
          name: 'Gut Health Biscuits',
          price: 999,
          packSize: '30 biscuits',
          keyIngredients: ['Probiotic cultures', 'Ginger', 'Fennel', 'Whole grains']
        }
      ],
      scientificFocus: 'Balances gut microbiome, supports digestion, enhances nutrient absorption',
      researchHighlights: [
        'Probiotics maintain healthy gut flora balance',
        'Ginger supports digestive comfort',
        'Prebiotic fiber feeds beneficial bacteria'
      ]
    },
    {
      name: 'Hormonal Balance',
      slug: 'hormonal-balance',
      description: 'Endocrine harmony for women\'s health',
      products: [
        {
          name: 'Hormonal Balance Biscuits',
          price: 1099,
          packSize: '30 biscuits',
          keyIngredients: ['Shatavari', 'Ashwagandha', 'Saffron', 'Dong Quai']
        }
      ],
      scientificFocus: 'Supports hormonal equilibrium, stress adaptation, reproductive health',
      researchHighlights: [
        'Shatavari supports female reproductive health',
        'Ashwagandha helps adapt to stress',
        'Saffron supports mood and hormonal balance'
      ]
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
            Our Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Explore our range of functional biscuits, each carefully formulated to address 
            specific aspects of health through the power of ancestral ingredients and 
            scientific validation.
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
              The Science Behind Our Formulations
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Each Harvest Bites product represents the perfect marriage of traditional wisdom 
              and modern science. We begin with time-honored ingredients that have been used 
              for generations, then validate their efficacy through contemporary research 
              and clinical studies.
            </p>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed mt-4">
              Our formulations are designed to work synergistically, with each ingredient 
              carefully selected not just for its individual benefits, but for how it enhances 
              the effectiveness of the complete formulation.
            </p>
          </div>
        </motion.section>

        {/* Product Lines */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="space-y-12">
            {productLines.map((line, index) => (
              <motion.div
                key={line.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1, ease: 'easeOut' }}
                className="border border-border"
              >
                <div className="p-8 lg:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-3xl font-serif font-medium text-espresso mb-2">
                          {line.name}
                        </h2>
                        <p className="text-lg font-sans text-muted-foreground">
                          {line.description}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                          Scientific Focus
                        </h3>
                        <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                          {line.scientificFocus}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                          Research Highlights
                        </h3>
                        <ul className="space-y-2">
                          {line.researchHighlights.map((highlight, idx) => (
                            <li key={idx} className="text-sm font-sans text-muted-foreground">
                              <span className="text-muted-gold mr-2">•</span>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-muted aspect-square flex items-center justify-center">
                        <span className="text-muted-foreground font-sans">Product Line Image</span>
                      </div>

                      {line.products.map((product, productIndex) => (
                        <div key={productIndex} className="border border-border p-6">
                          <h4 className="text-xl font-serif font-medium text-espresso mb-3">
                            {product.name}
                          </h4>
                          
                          <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm font-sans">
                              <span className="text-muted-foreground">Price:</span>
                              <span className="text-espresso font-medium">₹{product.price}</span>
                            </div>
                            <div className="flex justify-between text-sm font-sans">
                              <span className="text-muted-foreground">Pack Size:</span>
                              <span className="text-espresso">{product.packSize}</span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <h5 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                              Key Ingredients
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {product.keyIngredients.map((ingredient, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs font-sans text-muted-foreground bg-muted px-3 py-1"
                                >
                                  {ingredient}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <button className="w-full px-4 py-2 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors">
                              Add to Cart
                            </button>
                            <Link
                              href={`/products/${line.slug}`}
                              className="block w-full px-4 py-2 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Collection Overview */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-8 text-center">
            Complete Wellness Collection
          </h2>
          <div className="bg-secondary p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-medium text-espresso">
                  Comprehensive Daily Nourishment
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  Our Complete Wellness Collection includes all five functional formulations, 
                  providing comprehensive support for brain, bone, heart, gut, and hormonal health. 
                  This collection represents our commitment to holistic wellness through daily, 
                  intentional nourishment.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-sans">
                    <span className="text-muted-foreground">Collection Price:</span>
                    <span className="text-espresso font-medium">₹4,499</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans">
                    <span className="text-muted-foreground">Individual Value:</span>
                    <span className="text-espresso line-through">₹4,795</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans text-muted-gold">
                    <span>You Save:</span>
                    <span>₹296</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <button className="w-full px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors">
                    Purchase Collection
                  </button>
                  <Link
                    href="/products/complete-wellness-collection"
                    className="block w-full px-6 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
              <div className="bg-muted aspect-square flex items-center justify-center">
                <span className="text-muted-foreground font-sans">Collection Image</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Quality Commitment */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6, ease: 'easeOut' }}
          className="text-center py-12 border-t border-border"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
            Our Quality Promise
          </h2>
          <p className="text-lg font-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every Harvest Bites product is crafted with the utmost attention to quality, 
            purity, and efficacy. We stand behind our formulations and are committed to 
            helping you achieve your wellness goals through functional nourishment.
          </p>
          <Link
            href="/shop"
            className="inline-block px-10 py-4 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
          >
            Shop All Products
          </Link>
        </motion.section>
      </motion.div>
    </AppShell>
  );
}