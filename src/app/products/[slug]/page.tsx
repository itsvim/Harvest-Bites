'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

interface ProductDetailPageProps {
  params: {
    slug: string;
  };
}

const productData: Record<string, any> = {
  'brain-health-biscuits': {
    name: 'Brain Health Biscuits',
    price: 899,
    packSize: '30 biscuits',
    subtitle: 'Cognitive nourishment formulated for developing minds',
    description: 'Our Brain Health Biscuits are specifically designed to support the unique nutritional needs of growing children. During the critical developmental years, the brain requires specific nutrients to build neural pathways, support cognitive function, and establish the foundation for lifelong learning.',
    scientificBackground: 'Neurodevelopment research has identified key nutrients that are essential for brain growth and cognitive function. Our formulation combines traditional brain-supporting herbs with modern nutritional science to create a comprehensive approach to cognitive nourishment.',
    keyIngredients: [
      {
        name: 'Brahmi (Bacopa monnieri)',
        description: 'An ancient Ayurvedic herb traditionally used to enhance cognitive function and memory.',
        benefits: ['Improves memory retention', 'Enhances learning ability', 'Reduces anxiety', 'Supports focus'],
        scientificNote: 'Clinical studies have shown Brahmi to enhance memory consolidation and cognitive performance in children.'
      },
      {
        name: 'Almonds',
        description: 'Rich in vitamin E, healthy fats, and nutrients that support brain health.',
        benefits: ['Protects brain cells', 'Provides essential fatty acids', 'Supports cognitive function', 'Reduces oxidative stress'],
        scientificNote: 'Almonds contain riboflavin and L-carnitine, nutrients that support neurological activity and prevent cognitive decline.'
      },
      {
        name: 'Walnuts',
        description: 'Contains high levels of omega-3 fatty acids crucial for brain development.',
        benefits: ['Supports neural development', 'Improves cognitive performance', 'Enhances memory', 'Provides DHA precursors'],
        scientificNote: 'Walnuts are one of the richest plant-based sources of DHA, a critical omega-3 fatty acid for brain development.'
      },
      {
        name: 'Flaxseeds',
        description: 'Plant-based source of omega-3 fatty acids and fiber for brain health.',
        benefits: ['Supports brain cell membranes', 'Provides essential nutrients', 'Enhances cognitive function', 'Supports overall development'],
        scientificNote: 'Flaxseeds provide ALA, which the body converts to DHA, supporting brain cell membrane integrity.'
      }
    ],
    usage: 'Enjoy 1-2 biscuits daily as part of your child\'s morning routine or as an after-school snack. Consistency is key for optimal cognitive support.',
    targetAudience: 'Children ages 4-12',
    storage: 'Store in a cool, dry place. Consume within 30 days of opening for optimal freshness and potency.',
    researchHighlights: [
      'Studies show Brahmi enhances memory retention and cognitive performance in children',
      'Omega-3 fatty acids support brain cell membrane development and neural communication',
      'Vitamin E from almonds protects developing brain cells from oxidative damage',
      'Regular consumption of cognitive-supporting nutrients can improve academic performance'
    ]
  },
  'bone-health-biscuits': {
    name: 'Bone Health Biscuits',
    price: 899,
    packSize: '30 biscuits',
    subtitle: 'Structural integrity crafted for adult maintenance',
    description: 'Our Bone Health Biscuits provide essential nutrients that work synergistically to support bone mineralization, prevent density loss, and maintain structural integrity throughout adulthood.',
    scientificBackground: 'Bone health is a dynamic process of continuous remodeling that requires adequate intake of specific minerals and cofactors. Our formulation addresses the multifaceted nature of bone health.',
    keyIngredients: [
      {
        name: 'Calcium-Rich Millets',
        description: 'Ancient grains naturally high in calcium and other bone-supporting minerals.',
        benefits: ['Provides bioavailable calcium', 'Supports bone density', 'Offers trace minerals', 'Enhances mineral absorption'],
        scientificNote: 'Millets provide calcium in a form that is highly bioavailable and easily absorbed by the body.'
      },
      {
        name: 'Sesame Seeds',
        description: 'Nutrient-dense seeds containing calcium, magnesium, and zinc.',
        benefits: ['Supports bone mineralization', 'Provides essential minerals', 'Enhances bone strength', 'Supports bone remodeling'],
        scientificNote: 'Sesame seeds contain sesamin, a compound that may help support bone density and prevent bone loss.'
      },
      {
        name: 'Dried Figs',
        description: 'Natural source of calcium, magnesium, and other bone-supporting nutrients.',
        benefits: ['Supports calcium absorption', 'Provides essential minerals', 'Enhances bone health', 'Supports overall skeletal system'],
        scientificNote: 'Figs provide a natural source of calcium along with vitamin K, which helps regulate calcium binding in bones.'
      },
      {
        name: 'Almonds',
        description: 'Rich in calcium, magnesium, and vitamin E for bone maintenance.',
        benefits: ['Supports bone density', 'Provides essential minerals', 'Enhances bone strength', 'Protects bone cells'],
        scientificNote: 'Almonds provide magnesium, which is essential for calcium absorption and bone mineralization.'
      }
    ],
    usage: 'Enjoy 1-2 biscuits daily, preferably with a meal that contains vitamin D to enhance calcium absorption. Best consumed in the morning or early afternoon.',
    targetAudience: 'Adults ages 25-65',
    storage: 'Store in a cool, dry place away from direct sunlight. Consume within 30 days of opening.',
    researchHighlights: [
      'Adequate calcium intake throughout adulthood helps prevent osteoporosis later in life',
      'Magnesium plays a crucial role in calcium absorption and bone mineralization',
      'Vitamin K from plant sources helps regulate calcium binding in the bone matrix',
      'Regular consumption of bone-supporting nutrients can help maintain bone density'
    ]
  },
  'heart-health-biscuits': {
    name: 'Heart Health Biscuits',
    price: 899,
    packSize: '30 biscuits',
    subtitle: 'Cardiovascular support designed for adult wellness',
    description: 'Our Heart Health Biscuits provide targeted nutrients that support healthy circulation, maintain optimal cholesterol levels, and protect the cardiovascular system from oxidative stress.',
    scientificBackground: 'The cardiovascular system requires specific nutrients to maintain elasticity of blood vessels, regulate blood pressure, and support healthy cholesterol metabolism.',
    keyIngredients: [
      {
        name: 'Oats',
        description: 'Whole grains containing beta-glucan fiber that supports heart health.',
        benefits: ['Maintains healthy cholesterol', 'Supports blood vessel health', 'Provides soluble fiber', 'Enhances cardiovascular function'],
        scientificNote: 'Beta-glucan in oats has been shown to reduce LDL cholesterol levels and support cardiovascular health.'
      },
      {
        name: 'Flaxseeds',
        description: 'Rich in omega-3 fatty acids and fiber for cardiovascular support.',
        benefits: ['Supports heart health', 'Provides essential fatty acids', 'Maintains healthy cholesterol', 'Reduces inflammation'],
        scientificNote: 'ALA in flaxseeds converts to EPA and DHA, which support heart health and reduce inflammation.'
      },
      {
        name: 'Walnuts',
        description: 'Contains arginine and omega-3s that support blood vessel function.',
        benefits: ['Supports blood vessel health', 'Provides essential nutrients', 'Enhances circulation', 'Maintains healthy blood pressure'],
        scientificNote: 'Walnuts provide arginine, an amino acid that supports nitric oxide production and blood vessel relaxation.'
      },
      {
        name: 'Cinnamon',
        description: 'Traditional spice with compounds that support cardiovascular wellness.',
        benefits: ['Supports blood sugar balance', 'Provides antioxidants', 'Enhances heart health', 'Supports circulation'],
        scientificNote: 'Cinnamon contains compounds that may help support healthy blood sugar levels and cardiovascular function.'
      }
    ],
    usage: 'Enjoy 1-2 biscuits daily as part of a heart-healthy diet. Best consumed in the morning to support cardiovascular function throughout the day.',
    targetAudience: 'Adults ages 30-70',
    storage: 'Store in an airtight container in a cool, dry place. Use within 30 days of opening.',
    researchHighlights: [
      'Beta-glucan from oats helps maintain healthy cholesterol levels',
      'Omega-3 fatty acids support cardiovascular health and reduce inflammation',
      'Regular consumption of heart-healthy foods can reduce cardiovascular disease risk',
      'Antioxidants in cardiovascular-supporting foods protect against oxidative stress'
    ]
  },
  'gut-health-biscuits': {
    name: 'Gut Health Biscuits',
    price: 999,
    packSize: '30 biscuits',
    subtitle: 'Digestive harmony created for adult microbiome balance',
    description: 'Our Gut Health Biscuits combine probiotics, prebiotics, and digestive-supporting herbs to create a comprehensive approach to digestive wellness.',
    scientificBackground: 'The gut microbiome plays a crucial role in overall health, affecting everything from digestion to immune function. Our formulation supports a healthy microbiome through multiple mechanisms.',
    keyIngredients: [
      {
        name: 'Probiotic Cultures',
        description: 'Beneficial bacteria that support gut microbiome balance.',
        benefits: ['Balances gut flora', 'Supports digestion', 'Enhances nutrient absorption', 'Supports immune function'],
        scientificNote: 'Probiotics help maintain a healthy balance of gut bacteria, supporting digestive and immune health.'
      },
      {
        name: 'Ginger',
        description: 'Traditional root with compounds that support digestive comfort.',
        benefits: ['Soothes digestive tract', 'Reduces inflammation', 'Supports digestion', 'Enhances gut comfort'],
        scientificNote: 'Ginger contains gingerols and shogaols, compounds that support digestive comfort and reduce inflammation.'
      },
      {
        name: 'Fennel',
        description: 'Aromatic herb with compounds that support digestive harmony.',
        benefits: ['Supports digestive comfort', 'Reduces bloating', 'Enhances digestion', 'Soothes the gut'],
        scientificNote: 'Fennel contains anethole, a compound that supports digestive comfort and reduces gas and bloating.'
      },
      {
        name: 'Whole Grains',
        description: 'Provide prebiotic fiber that nourishes beneficial gut bacteria.',
        benefits: ['Feeds beneficial bacteria', 'Supports microbiome health', 'Enhances digestion', 'Provides essential nutrients'],
        scientificNote: 'Prebiotic fiber serves as food for beneficial gut bacteria, supporting a healthy microbiome.'
      }
    ],
    usage: 'Enjoy 1-2 biscuits daily, preferably on an empty stomach or between meals to maximize probiotic benefits. Consistency is key for maintaining gut health.',
    targetAudience: 'Adults ages 18-65',
    storage: 'Store in a cool, dry place. For optimal prob viability, avoid exposure to heat and moisture. Consume within 30 days.',
    researchHighlights: [
      'Probiotics help maintain healthy gut flora balance and support digestive health',
      'Prebiotic fiber nourishes beneficial gut bacteria and supports microbiome diversity',
      'Digestive herbs like ginger and fennel support gastrointestinal comfort',
      'A healthy gut microbiome is linked to improved immune function and overall wellbeing'
    ]
  },
  'hormonal-balance-biscuits': {
    name: 'Hormonal Balance Biscuits',
    price: 1099,
    packSize: '30 biscuits',
    subtitle: 'Endocrine harmony specifically formulated for women',
    description: 'Our Hormonal Balance Biscuits provide adaptogenic herbs and nutrients that support the endocrine system and help maintain hormonal equilibrium.',
    scientificBackground: 'The endocrine system is a complex network of glands that produce hormones regulating numerous bodily functions. Our formulation uses adaptogenic herbs.',
    keyIngredients: [
      {
        name: 'Shatavari',
        description: 'Adaptogenic herb traditionally used to support women\'s reproductive health.',
        benefits: ['Supports hormonal balance', 'Enhances reproductive health', 'Reduces stress', 'Supports endocrine function'],
        scientificNote: 'Shatavari has been used traditionally to support female reproductive health and hormonal balance.'
      },
      {
        name: 'Ashwagandha',
        description: 'Adaptogenic herb that helps the body adapt to stress and supports hormonal balance.',
        benefits: ['Supports stress response', 'Enhances hormonal balance', 'Reduces anxiety', 'Supports endocrine health'],
        scientificNote: 'Ashwagandha helps regulate cortisol levels and supports the body\'s stress response system.'
      },
      {
        name: 'Saffron',
        description: 'Precious spice with compounds that support mood and hormonal balance.',
        benefits: ['Supports emotional balance', 'Enhances mood', 'Provides antioxidants', 'Supports hormonal health'],
        scientificNote: 'Saffron contains compounds that may help support mood and emotional wellbeing in women.'
      },
      {
        name: 'Dong Quai',
        description: 'Traditional herb used to support women\'s hormonal and reproductive health.',
        benefits: ['Supports hormonal balance', 'Enhances reproductive health', 'Supports menstrual health', 'Provides essential nutrients'],
        scientificNote: 'Dong Quai has been traditionally used to support women\'s health and hormonal balance.'
      }
    ],
    usage: 'Enjoy 1-2 biscuits daily, preferably in the morning to support hormonal balance throughout the day. Best consumed consistently for optimal results.',
    targetAudience: 'Women ages 18-50',
    storage: 'Store in a cool, dry place away from direct light. Consume within 30 days of opening.',
    researchHighlights: [
      'Adaptogenic herbs help the body adapt to stress and support hormonal balance',
      'Traditional herbs have been used for centuries to support women\'s reproductive health',
      'Hormonal balance is essential for overall wellbeing and quality of life',
      'Regular consumption of supportive herbs can help maintain endocrine harmony'
    ]
  },
  'complete-wellness-collection': {
    name: 'Complete Wellness Collection',
    price: 4499,
    packSize: '150 biscuits (30 of each)',
    subtitle: 'Comprehensive daily nourishment for holistic health',
    description: 'Our Complete Wellness Collection includes all five functional formulations, providing comprehensive support for brain, bone, heart, gut, and hormonal health.',
    scientificBackground: 'Holistic health requires addressing multiple body systems simultaneously. This collection provides targeted support for five key areas of health.',
    keyIngredients: [
      {
        name: 'Complete Formulation',
        description: 'All five functional blends in one comprehensive collection.',
        benefits: ['Supports overall wellness', 'Provides comprehensive nutrition', 'Addresses multiple health areas', 'Offers complete support'],
        scientificNote: 'The collection provides synergistic benefits by addressing multiple aspects of health simultaneously.'
      }
    ],
    usage: 'Rotate through the different formulations throughout the week, consuming 1-2 biscuits daily. Each formulation can be taken at the time of day most appropriate for its benefits.',
    targetAudience: 'Adults seeking comprehensive wellness support',
    storage: 'Store individual packages in a cool, dry place. Consume within 30 days of opening each package.',
    researchHighlights: [
      'Comprehensive approach to health addresses multiple body systems',
      'Synergistic effects of multiple formulations enhance overall wellbeing',
      'Consistent daily nourishment supports long-term health goals',
      'Holistic approach provides more complete health support than single formulations'
    ]
  }
};

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = productData[params.slug];

  if (!product) {
    return (
      <AppShell>
        <div className="text-center py-20">
          <h1 className="text-4xl font-serif font-medium text-espresso mb-4">
            Product Not Found
          </h1>
          <p className="text-lg font-sans text-muted-foreground mb-8">
            The requested product could not be found.
          </p>
          <a href="/products" className="text-espresso hover:text-muted-gold transition-colors">
            Return to Products
          </a>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-6xl mx-auto"
      >
        {/* Product Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="bg-muted aspect-square flex items-center justify-center mb-6">
                <span className="text-muted-foreground font-sans">Product Image</span>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-2">
                  {product.name}
                </h1>
                <p className="text-xl font-sans text-muted-foreground">
                  {product.subtitle}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl font-serif font-medium text-espresso">
                    ₹{product.price}
                  </span>
                  <span className="text-sm font-sans text-muted-foreground">
                    {product.packSize}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <button className="w-full px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors">
                    Add to Cart
                  </button>
                  <button className="w-full px-6 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors">
                    Subscribe & Save 10%
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-border space-y-3">
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-muted-foreground">Target Audience:</span>
                  <span className="text-espresso">{product.targetAudience}</span>
                </div>
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-muted-foreground">Storage:</span>
                  <span className="text-espresso">{product.storage}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Product Description */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-serif font-medium text-espresso">
                Product Overview
              </h2>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                {product.description}
              </p>
              
              <div className="space-y-4">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Scientific Background
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  {product.scientificBackground}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Usage Guidelines
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  {product.usage}
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xl font-serif font-medium text-espresso">
                Research Highlights
              </h3>
              <ul className="space-y-3">
                {product.researchHighlights.map((highlight: string, index: number) => (
                  <li key={index} className="text-sm font-sans text-muted-foreground leading-relaxed">
                    <span className="text-muted-gold mr-2">•</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Key Ingredients */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-8">
            Key Ingredients
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.keyIngredients.map((ingredient: any, index: number) => (
              <div key={index} className="border border-border p-6">
                <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                  {ingredient.name}
                </h3>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-4">
                  {ingredient.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                    Benefits
                  </h4>
                  <ul className="space-y-1">
                    {ingredient.benefits.map((benefit: string, idx: number) => (
                      <li key={idx} className="text-sm font-sans text-muted-foreground">
                        • {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {ingredient.scientificNote && (
                  <div>
                    <h4 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                      Scientific Note
                    </h4>
                    <p className="text-sm font-sans text-muted-foreground leading-relaxed italic">
                      {ingredient.scientificNote}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.section>

        {/* Related Products */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="py-12 border-t border-border"
        >
          <h2 className="text-3xl font-serif font-medium text-espresso mb-8 text-center">
            Complete Your Ritual
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(productData)
              .filter(([key]) => key !== slug)
              .slice(0, 3)
              .map(([key, relatedProduct]) => (
                <div key={key} className="border border-border p-6">
                  <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-sm font-sans text-muted-foreground mb-4">
                    {relatedProduct.subtitle}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-serif font-medium text-espresso">
                      ₹{relatedProduct.price}
                    </span>
                    <span className="text-xs font-sans text-muted-foreground">
                      {relatedProduct.packSize}
                    </span>
                  </div>
                  <a
                    href={`/products/${key}`}
                    className="block w-full px-4 py-2 border border-espresso text-espresso font-sans text-xs uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
                  >
                    Explore
                  </a>
                </div>
              ))}
          </div>
        </motion.section>
      </motion.div>
    </AppShell>
  );
}