'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    receiveUpdates: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle signup logic here
    console.log('Signup attempt:', formData);
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <header className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-6"
          >
            Begin Your Journey
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Join the Harvest Bites community and start your ritual of daily nourishment 
            for balanced wellness.
          </motion.p>
        </header>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="border border-border p-8 lg:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-sans text-muted-foreground mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                  placeholder="First name"
                  required
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-sans text-muted-foreground mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                  placeholder="Last name"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-sans text-muted-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-sans text-muted-foreground mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                placeholder="Create a password"
                required
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-sans text-muted-foreground mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                placeholder="Confirm your password"
                required
              />
            </div>

            <div className="space-y-4">
              <label className="flex items-start">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className="mr-3 mt-1"
                  required
                />
                <span className="text-sm font-sans text-muted-foreground">
                  I agree to the{' '}
                  <Link href="/terms" className="text-espresso hover:text-muted-gold transition-colors">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-espresso hover:text-muted-gold transition-colors">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              <label className="flex items-start">
                <input
                  type="checkbox"
                  name="receiveUpdates"
                  checked={formData.receiveUpdates}
                  onChange={handleInputChange}
                  className="mr-3 mt-1"
                />
                <span className="text-sm font-sans text-muted-foreground">
                  I would like to receive wellness insights and updates from Harvest Bites
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
            >
              Begin Your Ritual
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm font-sans text-muted-foreground mb-4">
              Already have an account?{' '}
              <Link href="/login" className="text-espresso hover:text-muted-gold transition-colors">
                Return to your sanctuary
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-12"
        >
          <div className="bg-secondary p-8">
            <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
              What Awaits You
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                  Personal Ritual
                </h3>
                <p className="text-sm font-sans text-muted-foreground">
                  Track your wellness journey and build sustainable daily habits
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                  Expert Guidance
                </h3>
                <p className="text-sm font-sans text-muted-foreground">
                  Access personalized recommendations from our wellness concierge
                </p>
              </div>
              <div>
                <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                  Community Support
                </h3>
                <p className="text-sm font-sans text-muted-foreground">
                  Connect with others on their journey to balanced living
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mt-12 text-center"
        >
          <p className="text-sm font-sans text-muted-foreground">
            Questions about beginning your journey?{' '}
            <Link href="/contact" className="text-espresso hover:text-muted-gold transition-colors">
              Our wellness concierge is here to help
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}