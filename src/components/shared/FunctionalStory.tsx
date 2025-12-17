import { ReactNode } from 'react';

interface FunctionalStoryProps {
  title: string;
  subtitle: string;
  description: string;
  scientificBackground: string;
  keyIngredients: Array<{
    name: string;
    description: string;
    benefits: string[];
  }>;
  targetAudience: string;
  researchHighlights: string[];
  children?: ReactNode;
}

export default function FunctionalStory({
  title,
  subtitle,
  description,
  scientificBackground,
  keyIngredients,
  targetAudience,
  researchHighlights,
  children
}: FunctionalStoryProps) {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif font-medium text-espresso mb-4">
          {title}
        </h1>
        <p className="text-xl font-sans text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="bg-secondary inline-block px-6 py-2">
          <span className="text-sm font-sans text-espresso uppercase tracking-wider">
            For {targetAudience}
          </span>
        </div>
      </section>

      {/* 60/40 Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-3xl font-serif font-medium text-espresso">
            Understanding {title}
          </h2>
          <p className="text-lg font-sans text-muted-foreground leading-relaxed">
            {description}
          </p>
          
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-medium text-espresso">
              Scientific Background
            </h3>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              {scientificBackground}
            </p>
          </div>
        </div>
        
        <div className="space-y-6">
          <h3 className="text-xl font-serif font-medium text-espresso">
            Research Highlights
          </h3>
          <ul className="space-y-3">
            {researchHighlights.map((highlight, index) => (
              <li key={index} className="text-sm font-sans text-muted-foreground leading-relaxed">
                <span className="text-muted-gold mr-2">•</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key Ingredients */}
      <section className="mb-16">
        <h2 className="text-3xl font-serif font-medium text-espresso mb-8">
          Key Ingredients
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {keyIngredients.map((ingredient, index) => (
            <div key={index} className="border border-border p-6">
              <h3 className="text-xl font-serif font-medium text-espresso mb-3">
                {ingredient.name}
              </h3>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-4">
                {ingredient.description}
              </p>
              <div>
                <h4 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                  Benefits
                </h4>
                <ul className="space-y-1">
                  {ingredient.benefits.map((benefit, idx) => (
                    <li key={idx} className="text-sm font-sans text-muted-foreground">
                      • {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Content */}
      {children && (
        <section className="mb-16">
          {children}
        </section>
      )}

      {/* Call to Action */}
      <section className="text-center py-12 border-t border-border">
        <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
          Experience the Benefits
        </h2>
        <p className="text-lg font-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
          Discover how our {title.toLowerCase()} formulation can support your wellness journey 
          through daily, intentional nourishment.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300">
            Shop {title} Formula
          </button>
          <button className="px-8 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider hover:bg-espresso hover:text-linen transition-colors duration-300">
            Learn More
          </button>
        </div>
      </section>
    </div>
  );
}