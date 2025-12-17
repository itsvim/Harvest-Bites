'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Account() {
  const [activeTab, setActiveTab] = useState('overview');
  const [journalEntry, setJournalEntry] = useState('');

  // Mock data for the account dashboard
  const userData = {
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    memberSince: 'January 2024',
    ritualStreak: 28,
    currentProducts: [
      { name: 'Brain Health Biscuits', started: '2024-01-15', benefits: ['Improved focus', 'Better memory'] },
      { name: 'Gut Health Biscuits', started: '2024-02-01', benefits: ['Reduced bloating', 'Better digestion'] }
    ],
    recentActivity: [
      { date: '2024-03-15', action: 'Completed 28-day ritual streak', type: 'achievement' },
      { date: '2024-03-14', action: 'Added Gut Health Biscuits to routine', type: 'product' },
      { date: '2024-03-10', action: 'Journal entry: Feeling more balanced', type: 'journal' }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'ritual', label: 'Ritual Tracker', icon: '📅' },
    { id: 'journal', label: 'Wellness Journal', icon: '📝' },
    { id: 'insights', label: 'Personal Insights', icon: '💡' }
  ];

  const handleJournalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle journal submission
    console.log('Journal entry:', journalEntry);
    setJournalEntry('');
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <header className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-4"
          >
            Your Wellness Sanctuary
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground"
          >
            Welcome back, {userData.name}. Track your journey and nurture your daily ritual.
          </motion.p>
        </header>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="border border-border p-6 text-center">
            <div className="text-3xl font-serif font-medium text-espresso mb-2">
              {userData.ritualStreak}
            </div>
            <div className="text-sm font-sans text-muted-foreground">
              Day Ritual Streak
            </div>
          </div>
          <div className="border border-border p-6 text-center">
            <div className="text-3xl font-serif font-medium text-espresso mb-2">
              {userData.currentProducts.length}
            </div>
            <div className="text-sm font-sans text-muted-foreground">
              Active Products
            </div>
          </div>
          <div className="border border-border p-6 text-center">
            <div className="text-3xl font-serif font-medium text-espresso mb-2">
              {userData.recentActivity.length}
            </div>
            <div className="text-sm font-sans text-muted-foreground">
              Recent Activities
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="border-b border-border">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 text-sm font-sans uppercase tracking-wider transition-colors ${
                    activeTab === tab.id
                      ? 'text-espresso border-b-2 border-espresso'
                      : 'text-muted-foreground hover:text-espresso'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Current Products */}
              <div className="border border-border p-6">
                <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                  Your Current Ritual
                </h2>
                <div className="space-y-4">
                  {userData.currentProducts.map((product, index) => (
                    <div key={index} className="pb-4 border-b border-border last:border-b-0">
                      <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                        {product.name}
                      </h3>
                      <p className="text-sm font-sans text-muted-foreground mb-2">
                        Started: {product.started}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.benefits.map((benefit, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-sans text-muted-foreground bg-muted px-2 py-1"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="border border-border p-6">
                <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {userData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-muted flex items-center justify-center text-xs">
                        {activity.type === 'achievement' ? '🏆' : activity.type === 'product' ? '🛒' : '📝'}
                      </div>
                      <div>
                        <p className="text-sm font-sans text-espresso">
                          {activity.action}
                        </p>
                        <p className="text-xs font-sans text-muted-foreground">
                          {activity.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ritual' && (
            <div className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Ritual Tracker
              </h2>
              <div className="grid grid-cols-7 gap-2 mb-8">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                  <div key={index} className="text-center text-sm font-sans text-muted-foreground">
                    {day}
                  </div>
                ))}
                {/* Calendar days - simplified representation */}
                {Array.from({ length: 28 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 flex items-center justify-center text-sm font-sans rounded-sm ${
                      i < userData.ritualStreak
                        ? 'bg-espresso text-linen'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="text-center">
                <p className="text-lg font-serif font-medium text-espresso mb-2">
                  {userData.ritualStreak} Day Streak
                </p>
                <p className="text-sm font-sans text-muted-foreground">
                  Consistency is the foundation of lasting wellness
                </p>
              </div>
            </div>
          )}

          {activeTab === 'journal' && (
            <div className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Wellness Journal
              </h2>
              <form onSubmit={handleJournalSubmit} className="space-y-6">
                <div>
                  <label htmlFor="journalEntry" className="block text-sm font-sans text-muted-foreground mb-2">
                    Today's Reflection
                  </label>
                  <textarea
                    id="journalEntry"
                    value={journalEntry}
                    onChange={(e) => setJournalEntry(e.target.value)}
                    rows={6}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors resize-none"
                    placeholder="How are you feeling today? What insights have you gained from your wellness ritual?"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
                >
                  Save Entry
                </button>
              </form>
              
              <div className="mt-8">
                <h3 className="text-lg font-serif font-medium text-espresso mb-4">
                  Recent Entries
                </h3>
                <div className="space-y-4">
                  <div className="border border-border p-4">
                    <p className="text-sm font-sans text-muted-foreground mb-2">March 14, 2024</p>
                    <p className="text-sm font-sans text-espresso">Feeling more balanced and centered. The gut health biscuits are really making a difference in my digestion.</p>
                  </div>
                  <div className="border border-border p-4">
                    <p className="text-sm font-sans text-muted-foreground mb-2">March 10, 2024</p>
                    <p className="text-sm font-sans text-espresso">Noticed improved focus at work. The brain health biscuits seem to be supporting my cognitive function.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Personal Insights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-secondary p-6">
                  <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                    Wellness Progress
                  </h3>
                  <p className="text-sm font-sans text-muted-foreground mb-4">
                    Based on your ritual consistency and journal entries, you're showing excellent progress in your wellness journey.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-sans">
                      <span className="text-muted-foreground">Consistency</span>
                      <span className="text-espresso">92%</span>
                    </div>
                    <div className="w-full bg-muted h-2">
                      <div className="w-11/12 bg-muted-gold h-2"></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-secondary p-6">
                  <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                    Recommended Focus
                  </h3>
                  <p className="text-sm font-sans text-muted-foreground mb-4">
                    Consider incorporating mindfulness practices with your current ritual to enhance stress management.
                  </p>
                  <Link
                    href="/shop"
                    className="text-sm font-sans text-espresso hover:text-muted-gold transition-colors"
                  >
                    Explore stress-support products →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className="text-center"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="px-6 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
            >
              Shop Products
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
            >
              Contact Concierge
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}