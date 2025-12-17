'use client';

import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';
import FunctionalStory from '@/components/shared/FunctionalStory';

interface BenefitDetailPageProps {
  params: {
    pillar: string;
  };
}

const benefitData: Record<string, any> = {
  brain: {
    title: 'Brain Health',
    subtitle: 'Cognitive nourishment formulated for developing minds',
    description: 'Our Brain Health formulation is specifically designed to support the unique nutritional needs of growing children. During the critical developmental years, the brain requires specific nutrients to build neural pathways, support cognitive function, and establish the foundation for lifelong learning.',
    scientificBackground: 'Neurodevelopment research has identified key nutrients that are essential for brain growth and cognitive function. Our formulation combines traditional brain-supporting herbs with modern nutritional science to create a comprehensive approach to cognitive nourishment.',
    targetAudience: 'children ages 4-12',
    researchHighlights: [
      'Studies show Brahmi enhances memory retention and cognitive performance',
      'Omega-3 fatty acids from walnuts support brain cell membrane development',
      'Flaxseeds provide ALA, converted to DHA for neural development',
      'Almonds offer vitamin E, protecting brain cells from oxidative stress'
    ],
    keyIngredients: [
      {
        name: 'Brahmi (Bacopa monnieri)',
        description: 'An ancient Ayurvedic herb traditionally used to enhance cognitive function and memory.',
        benefits: ['Improves memory retention', 'Enhances learning ability', 'Reduces anxiety', 'Supports focus']
      },
      {
        name: 'Almonds',
        description: 'Rich in vitamin E, healthy fats, and nutrients that support brain health.',
        benefits: ['Protects brain cells', 'Provides essential fatty acids', 'Supports cognitive function', 'Reduces oxidative stress']
      },
      {
        name: 'Walnuts',
        description: 'Contains high levels of omega-3 fatty acids crucial for brain development.',
        benefits: ['Supports neural development', 'Improves cognitive performance', 'Enhances memory', 'Provides DHA precursors']
      },
      {
        name: 'Flaxseeds',
        description: 'Plant-based source of omega-3 fatty acids and fiber for brain health.',
        benefits: ['Supports brain cell membranes', 'Provides essential nutrients', 'Enhances cognitive function', 'Supports overall development']
      }
    ]
  },
  bone: {
    title: 'Bone Health',
    subtitle: 'Structural integrity crafted for adult maintenance',
    description: 'As we age, maintaining bone density becomes increasingly important for overall health and mobility. Our Bone Health formulation provides essential nutrients that work synergistically to support bone mineralization, prevent density loss, and maintain structural integrity.',
    scientificBackground: 'Bone health is a dynamic process of continuous remodeling that requires adequate intake of specific minerals and cofactors. Our formulation addresses the multifaceted nature of bone health by providing nutrients that support both bone formation and maintenance.',
    targetAudience: 'adults ages 25-65',
    researchHighlights: [
      'Calcium-rich millets provide highly bioavailable calcium for bone formation',
      'Sesame seeds contain calcium, magnesium, and zinc for bone mineralization',
      'Vitamin K from leafy greens supports calcium binding in bone matrix',
      'Magnesium regulates calcium transport and bone mineral density'
    ],
    keyIngredients: [
      {
        name: 'Calcium-Rich Millets',
        description: 'Ancient grains naturally high in calcium and other bone-supporting minerals.',
        benefits: ['Provides bioavailable calcium', 'Supports bone density', 'Offers trace minerals', 'Enhances mineral absorption']
      },
      {
        name: 'Sesame Seeds',
        description: 'Nutrient-dense seeds containing calcium, magnesium, and zinc.',
        benefits: ['Supports bone mineralization', 'Provides essential minerals', 'Enhances bone strength', 'Supports bone remodeling']
      },
      {
        name: 'Dried Figs',
        description: 'Natural source of calcium, magnesium, and other bone-supporting nutrients.',
        benefits: ['Supports calcium absorption', 'Provides essential minerals', 'Enhances bone health', 'Supports overall skeletal system']
      },
      {
        name: 'Almonds',
        description: 'Rich in calcium, magnesium, and vitamin E for bone maintenance.',
        benefits: ['Supports bone density', 'Provides essential minerals', 'Enhances bone strength', 'Protects bone cells']
      }
    ]
  },
  heart: {
    title: 'Heart Health',
    subtitle: 'Cardiovascular support designed for adult wellness',
    description: 'Cardiovascular health is foundational to overall wellbeing, and our Heart Health formulation provides targeted nutrients that support healthy circulation, maintain optimal cholesterol levels, and protect the cardiovascular system from oxidative stress.',
    scientificBackground: 'The cardiovascular system requires specific nutrients to maintain elasticity of blood vessels, regulate blood pressure, and support healthy cholesterol metabolism. Our formulation combines traditional heart-supporting ingredients with scientifically validated nutrients.',
    targetAudience: 'adults ages 30-70',
    researchHighlights: [
      'Beta-glucan from oats helps maintain healthy cholesterol levels',
      'Omega-3 fatty acids in flaxseeds support cardiovascular health',
      'Walnuts provide arginine, which supports blood vessel function',
      'Cinnamon helps maintain healthy blood sugar levels, supporting heart health'
    ],
    keyIngredients: [
      {
        name: 'Oats',
        description: 'Whole grains containing beta-glucan fiber that supports heart health.',
        benefits: ['Maintains healthy cholesterol', 'Supports blood vessel health', 'Provides soluble fiber', 'Enhances cardiovascular function']
      },
      {
        name: 'Flaxseeds',
        description: 'Rich in omega-3 fatty acids and fiber for cardiovascular support.',
        benefits: ['Supports heart health', 'Provides essential fatty acids', 'Maintains healthy cholesterol', 'Reduces inflammation']
      },
      {
        name: 'Walnuts',
        description: 'Contains arginine and omega-3s that support blood vessel function.',
        benefits: ['Supports blood vessel health', 'Provides essential nutrients', 'Enhances circulation', 'Maintains healthy blood pressure']
      },
      {
        name: 'Cinnamon',
        description: 'Traditional spice with compounds that support cardiovascular wellness.',
        benefits: ['Supports blood sugar balance', 'Provides antioxidants', 'Enhances heart health', 'Supports circulation']
      }
    ]
  },
  gut: {
    title: 'Gut Health',
    subtitle: 'Digestive harmony created for adult microbiome balance',
    description: 'The gut microbiome plays a crucial role in overall health, influencing everything from digestion to immune function. Our Gut Health formulation combines probiotics, prebiotics, and digestive-supporting herbs to create a comprehensive approach to digestive wellness.',
    scientificBackground: 'Emerging research has established the gut microbiome as a key player in overall health, affecting digestion, immunity, and even mental wellbeing. Our formulation supports a healthy microbiome through multiple mechanisms.',
    targetAudience: 'adults ages 18-65',
    researchHighlights: [
      'Probiotic cultures help maintain healthy gut flora balance',
      'Ginger supports digestive comfort and reduces inflammation',
      'Fennel provides compounds that soothe the digestive tract',
      'Whole grains offer prebiotic fiber that feeds beneficial bacteria'
    ],
    keyIngredients: [
      {
        name: 'Probiotic Cultures',
        description: 'Beneficial bacteria that support gut microbiome balance.',
        benefits: ['Balances gut flora', 'Supports digestion', 'Enhances nutrient absorption', 'Supports immune function']
      },
      {
        name: 'Ginger',
        description: 'Traditional root with compounds that support digestive comfort.',
        benefits: ['Soothes digestive tract', 'Reduces inflammation', 'Supports digestion', 'Enhances gut comfort']
      },
      {
        name: 'Fennel',
        description: 'Aromatic herb with compounds that support digestive harmony.',
        benefits: ['Supports digestive comfort', 'Reduces bloating', 'Enhances digestion', 'Soothes the gut']
      },
      {
        name: 'Whole Grains',
        description: 'Provide prebiotic fiber that nourishes beneficial gut bacteria.',
        benefits: ['Feeds beneficial bacteria', 'Supports microbiome health', 'Enhances digestion', 'Provides essential nutrients']
      }
    ]
  },
  hormonal: {
    title: 'Hormonal Balance',
    subtitle: 'Endocrine harmony specifically formulated for women',
    description: 'Hormonal balance is essential for women\'s health, affecting everything from mood and energy to reproductive function. Our Hormonal Balance formulation provides adaptogenic herbs and nutrients that support the endocrine system and help maintain hormonal equilibrium.',
    scientificBackground: 'The endocrine system is a complex network of glands that produce hormones regulating numerous bodily functions. Our formulation uses adaptogenic herbs that help the body adapt to stress and maintain hormonal balance through multiple pathways.',
    targetAudience: 'women ages 18-50',
    researchHighlights: [
      'Shatavari supports female reproductive health and hormonal balance',
      'Ashwagandha helps the body adapt to stress and supports endocrine function',
      'Saffron provides compounds that support mood and hormonal balance',
      'Dong Quai traditionally used to support women\'s hormonal health'
    ],
    keyIngredients: [
      {
        name: 'Shatavari',
        description: 'Adaptogenic herb traditionally used to support women\'s reproductive health.',
        benefits: ['Supports hormonal balance', 'Enhances reproductive health', 'Reduces stress', 'Supports endocrine function']
      },
      {
        name: 'Ashwagandha',
        description: 'Adaptogenic herb that helps the body adapt to stress and supports hormonal balance.',
        benefits: ['Supports stress response', 'Enhances hormonal balance', 'Reduces anxiety', 'Supports endocrine health']
      },
      {
        name: 'Saffron',
        description: 'Precious spice with compounds that support mood and hormonal balance.',
        benefits: ['Supports emotional balance', 'Enhances mood', 'Provides antioxidants', 'Supports hormonal health']
      },
      {
        name: 'Dong Quai',
        description: 'Traditional herb used to support women\'s hormonal and reproductive health.',
        benefits: ['Supports hormonal balance', 'Enhances reproductive health', 'Supports menstrual health', 'Provides essential nutrients']
      }
    ]
  }
};

export default function BenefitDetailPage({ params }: BenefitDetailPageProps) {
  const benefit = benefitData[params.pillar];

  if (!benefit) {
    return (
      <AppShell>
        <div className="text-center py-20">
          <h1 className="text-4xl font-serif font-medium text-espresso mb-4">
            Benefit Not Found
          </h1>
          <p className="text-lg font-sans text-muted-foreground mb-8">
            The requested benefit pillar could not be found.
          </p>
          <a href="/benefits" className="text-espresso hover:text-muted-gold transition-colors">
            Return to Benefits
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
      >
        <FunctionalStory
          title={benefit.title}
          subtitle={benefit.subtitle}
          description={benefit.description}
          scientificBackground={benefit.scientificBackground}
          keyIngredients={benefit.keyIngredients}
          targetAudience={benefit.targetAudience}
          researchHighlights={benefit.researchHighlights}
        >
          {/* Additional content specific to each benefit can be added here */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="text-2xl font-serif font-medium text-espresso mb-4">
                Daily Integration
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                Our {benefit.title.toLowerCase()} formulation is designed to integrate seamlessly 
                into your daily routine. Each biscuit provides a precise combination of nutrients 
                that work synergistically to support your specific health goals.
              </p>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed mt-4">
                For optimal results, enjoy as part of your morning ritual or as a mindful 
                afternoon snack. Consistency is key to experiencing the full benefits of 
                functional nourishment.
              </p>
            </div>
            <div className="bg-muted aspect-square flex items-center justify-center">
              <span className="text-muted-foreground font-sans">Product Image</span>
            </div>
          </motion.section>
        </FunctionalStory>
      </motion.div>
    </AppShell>
  );
}