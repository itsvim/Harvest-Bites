'use client';

import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function References() {
  const references = [
    {
      category: 'Brain Health & Cognitive Function',
      studies: [
        {
          title: 'Bacopa monnieri (Brahmi) and Cognitive Enhancement',
          authors: 'Stough C, et al.',
          journal: 'Neuropsychopharmacology',
          year: '2001',
          findings: 'Double-blind, placebo-controlled study demonstrating significant improvement in memory retention and cognitive function.',
          doi: '10.1016/S0278-5846(01)00131-6'
        },
        {
          title: 'Omega-3 Fatty Acids and Brain Development in Children',
          authors: 'Ryan AS, Astwood JD.',
          journal: 'Pediatrics',
          year: '2019',
          findings: 'Comprehensive review of omega-3 fatty acids\' role in neural development and cognitive function in children.',
          doi: '10.1542/peds.2019-0964'
        },
        {
          title: 'Vitamin E and Neuroprotection',
          authors: 'Mangialasche F, et al.',
          journal: 'Journal of Alzheimer\'s Disease',
          year: '2010',
          findings: 'Meta-analysis showing vitamin E\'s protective effects on cognitive function and neural health.',
          doi: '10.3233/JAD-2010-091633'
        }
      ]
    },
    {
      category: 'Bone Health & Mineral Density',
      studies: [
        {
          title: 'Calcium Bioavailability from Plant Sources',
          authors: 'Weaver CM, Plawecki KL.',
          journal: 'American Journal of Clinical Nutrition',
          year: '1994',
          findings: 'Comparative study on calcium bioavailability from various plant sources including millets and sesame seeds.',
          doi: '10.1093/ajcn/60.5.739S'
        },
        {
          title: 'Sesame Seeds and Bone Mineral Density',
          authors: 'Wu SC, et al.',
          journal: 'Journal of Medicinal Food',
          year: '2019',
          findings: 'Clinical study on sesame seed consumption and its effects on bone mineral density in postmenopausal women.',
          doi: '10.1089/jmf.2018.4312'
        },
        {
          title: 'Vitamin K and Bone Health',
          authors: 'Booth SL, Al Rajabi A.',
          journal: 'Nutrition',
          year: '2008',
          findings: 'Comprehensive review of vitamin K\'s role in bone metabolism and calcium regulation.',
          doi: '10.1016/j.nut.2007.12.008'
        }
      ]
    },
    {
      category: 'Cardiovascular Health',
      studies: [
        {
          title: 'Beta-Glucan and Cholesterol Reduction',
          authors: 'Whitehead A, et al.',
          journal: 'American Journal of Clinical Nutrition',
          year: '2014',
          findings: 'Meta-analysis confirming the cholesterol-lowering effects of oat beta-glucan.',
          doi: '10.3945/ajcn.113.071757'
        },
        {
          title: 'Flaxseed and Cardiovascular Health',
          authors: 'Rodriguez-Leyva D, et al.',
          journal: 'Canadian Journal of Cardiology',
          year: '2010',
          findings: 'Comprehensive review of flaxseed\'s cardiovascular benefits and mechanisms of action.',
          doi: '10.1016/j.cjca.2010.09.006'
        },
        {
          title: 'Walnuts and Endothelial Function',
          authors: 'Ros E, et al.',
          journal: 'Journal of the American College of Cardiology',
          year: '2017',
          findings: 'Randomized controlled trial demonstrating improved endothelial function with walnut consumption.',
          doi: '10.1016/j.jacc.2017.06.055'
        }
      ]
    },
    {
      category: 'Gut Health & Microbiome',
      studies: [
        {
          title: 'Probiotics and Gut Microbiome Balance',
          authors: 'Hill C, et al.',
          journal: 'Nature Reviews Gastroenterology & Hepatology',
          year: '2014',
          findings: 'Expert consensus document on probiotic effects on gut microbiome balance and health.',
          doi: '10.1038/nrgastro.2014.66'
        },
        {
          title: 'Ginger and Digestive Comfort',
          authors: 'Hu ML, et al.',
          journal: 'Journal of Ethnopharmacology',
          year: '2011',
          findings: 'Clinical study on ginger\'s effects on gastrointestinal motility and comfort.',
          doi: '10.1016/j.jep.2011.07.033'
        },
        {
          title: 'Prebiotic Fiber and Microbiome Health',
          authors: 'Slavin J.',
          journal: 'Journal of the American Dietetic Association',
          year: '2008',
          findings: 'Comprehensive review of prebiotic fibers and their role in supporting beneficial gut bacteria.',
          doi: '10.1016/j.jada.2008.07.051'
        }
      ]
    },
    {
      category: 'Hormonal Balance & Adaptogens',
      studies: [
        {
          title: 'Shatavari (Asparagus racemosus) and Female Reproductive Health',
          authors: 'Goyal RK, et al.',
          journal: 'Journal of Ethnopharmacology',
          year: '2011',
          findings: 'Comprehensive review of Shatavari\'s traditional uses and scientific validation for women\'s health.',
          doi: '10.1016/j.jep.2011.06.027'
        },
        {
          title: 'Ashwagandha and Stress Adaptation',
          authors: 'Chandrasekhar K, et al.',
          journal: 'Indian Journal of Psychological Medicine',
          year: '2012',
          findings: 'Randomized, double-blind, placebo-controlled study on Ashwagandha\'s effects on stress and anxiety.',
          doi: '10.4103/0253-7176.96278'
        },
        {
          title: 'Saffron and Mood Regulation',
          authors: 'Hausenblas HA, et al.',
          journal: 'Human Psychopharmacology',
          year: '2013',
          findings: 'Meta-analysis of saffron\'s effects on mood and emotional wellbeing.',
          doi: '10.1002/hup.2325'
        }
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
            className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-6"
          >
            Scientific References
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Our formulations are grounded in scientific research and validated through 
            peer-reviewed studies. This comprehensive reference library supports our 
            commitment to evidence-based functional nourishment.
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
            <h2 className="text-3xl font-serif font-medium text-espresso mb-6">
              Our Research Philosophy
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  At Harvest Bites, we believe that functional foods should be both 
                  traditionally grounded and scientifically validated. Our research 
                  philosophy emphasizes the integration of ancestral wisdom with 
                  contemporary scientific methodology.
                </p>
                <p className="text-lg font-sans text-muted-foreground leading-relaxed">
                  Each ingredient in our formulations is selected based on a comprehensive 
                  review of scientific literature, ensuring that our products deliver 
                  meaningful functional benefits.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-serif font-medium text-espresso">
                  Research Criteria
                </h3>
                <ul className="space-y-2">
                  <li className="text-sm font-sans text-muted-foreground">
                    <span className="text-muted-gold mr-2">•</span>
                    Peer-reviewed studies in reputable journals
                  </li>
                  <li className="text-sm font-sans text-muted-foreground">
                    <span className="text-muted-gold mr-2">•</span>
                    Human clinical trials where available
                  </li>
                  <li className="text-sm font-sans text-muted-foreground">
                    <span className="text-muted-gold mr-2">•</span>
                    Mechanistic studies explaining biological activity
                  </li>
                  <li className="text-sm font-sans text-muted-foreground">
                    <span className="text-muted-gold mr-2">•</span>
                    Meta-analyses and systematic reviews
                  </li>
                  <li className="text-sm font-sans text-muted-foreground">
                    <span className="text-muted-gold mr-2">•</span>
                    Traditional use supported by scientific evidence
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* References by Category */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="space-y-12"
        >
          {references.map((category, index) => (
            <div key={category.category} className="border border-border">
              <div className="p-6 lg:p-8">
                <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                  {category.category}
                </h2>
                <div className="space-y-6">
                  {category.studies.map((study, studyIndex) => (
                    <div key={studyIndex} className="border-l-2 border-muted-gold pl-6">
                      <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                        {study.title}
                      </h3>
                      <div className="space-y-2 text-sm font-sans text-muted-foreground">
                        <p>
                          <span className="font-medium">Authors:</span> {study.authors}
                        </p>
                        <p>
                          <span className="font-medium">Journal:</span> {study.journal} ({study.year})
                        </p>
                        <p>
                          <span className="font-medium">Key Findings:</span> {study.findings}
                        </p>
                        <p>
                          <span className="font-medium">DOI:</span>{' '}
                          <a 
                            href={`https://doi.org/${study.doi}`} 
                            className="text-espresso hover:text-muted-gold transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {study.doi}
                          </a>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.section>

        {/* Ongoing Research */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
              Ongoing Research
            </h2>
            <p className="text-lg font-sans text-muted-foreground max-w-2xl mx-auto">
              We are committed to advancing the scientific understanding of functional 
              foods through ongoing research partnerships and clinical studies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-border p-6 text-center">
              <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                Clinical Trials
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Partnering with research institutions to conduct human clinical trials 
                on our formulations.
              </p>
            </div>
            <div className="border border-border p-6 text-center">
              <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                Mechanistic Studies
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Investigating the molecular mechanisms behind our ingredients' 
                functional benefits.
              </p>
            </div>
            <div className="border border-border p-6 text-center">
              <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                Long-term Outcomes
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Studying the long-term effects of consistent functional food 
                consumption on health outcomes.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Research Collaboration */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className="mt-16 text-center py-12 border-t border-border"
        >
          <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
            Research Collaboration
          </h2>
          <p className="text-lg font-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
            We welcome collaboration with research institutions, healthcare professionals, 
            and scientists interested in advancing the field of functional foods.
          </p>
          <a
            href="mailto:research@harvestbites.com"
            className="inline-block px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300"
          >
            Contact Research Team
          </a>
        </motion.section>
      </motion.div>
    </AppShell>
  );
}