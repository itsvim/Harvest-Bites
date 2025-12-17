'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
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
    // Handle login logic here
    console.log('Login attempt:', formData);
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
            Welcome Back
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Enter your personal sanctuary and continue your wellness journey with Harvest Bites.
          </motion.p>
        </header>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="border border-border p-8 lg:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <span className="text-sm font-sans text-muted-foreground">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm font-sans text-espresso hover:text-muted-gold transition-colors">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
            >
              Enter Your Sanctuary
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm font-sans text-muted-foreground mb-4">
              Don't have an account?{' '}
              <Link href="/signup" className="text-espresso hover:text-muted-gold transition-colors">
                Begin your journey
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Ritual Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-12 text-center"
        >
          <div className="bg-secondary p-8">
            <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
              Your Wellness Ritual Awaits
            </h2>
            <p className="text-lg font-sans text-muted-foreground leading-relaxed">
              Each visit to your personal sanctuary is an opportunity to reconnect with 
              your wellness goals and track your journey toward balanced living through 
              daily nourishment.
            </p>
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
            Need assistance accessing your account?{' '}
            <Link href="/contact" className="text-espresso hover:text-muted-gold transition-colors">
              Contact our wellness concierge
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}