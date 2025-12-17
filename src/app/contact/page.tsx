'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Contact form submission:', formData);
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <header className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-6"
          >
            VIP Concierge Service
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-xl font-sans text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Our wellness concierge is here to provide personalized guidance and support 
            for your journey with Harvest Bites.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          >
            <div className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Personal Assistance
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-sans text-muted-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="Your name"
                    required
                  />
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
                  <label htmlFor="inquiryType" className="block text-sm font-sans text-muted-foreground mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="product">Product Guidance</option>
                    <option value="wellness">Wellness Consultation</option>
                    <option value="order">Order Support</option>
                    <option value="partnership">Partnership Opportunity</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-sans text-muted-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="How may we assist you?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-sans text-muted-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors resize-none"
                    placeholder="Please share your inquiry in detail..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Get in Touch
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                    Email
                  </h3>
                  <p className="text-lg font-sans text-muted-foreground">
                    concierge@harvestbites.com
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                    Phone
                  </h3>
                  <p className="text-lg font-sans text-muted-foreground">
                    +91 1234567890
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-serif font-medium text-espresso uppercase tracking-wider mb-2">
                    Hours
                  </h3>
                  <p className="text-lg font-sans text-muted-foreground">
                    Monday - Friday: 9:00 AM - 6:00 PM IST
                  </p>
                  <p className="text-lg font-sans text-muted-foreground">
                    Saturday: 10:00 AM - 4:00 PM IST
                  </p>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-secondary p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
                Our Commitment
              </h2>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-4">
                We understand that your wellness journey is personal and time-sensitive. 
                Our VIP concierge team is committed to providing thoughtful, personalized 
                responses to your inquiries.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-muted-gold">✓</span>
                  <span className="text-sm font-sans text-muted-foreground">
                    General inquiries: Within 24 hours
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-muted-gold">✓</span>
                  <span className="text-sm font-sans text-muted-foreground">
                    Product guidance: Within 12 hours
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-muted-gold">✓</span>
                  <span className="text-sm font-sans text-muted-foreground">
                    Urgent matters: Within 4 hours
                  </span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
                Visit Our Sanctuary
              </h2>
              <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-4">
                Experience Harvest Bites in person at our wellness sanctuary. 
                By appointment only for personalized consultations.
              </p>
              <address className="text-sm font-sans text-muted-foreground not-italic">
                <p>Harvest Bites Wellness Sanctuary</p>
                <p>123 Wellness Avenue</p>
                <p>Bangalore, Karnataka 560001</p>
                <p>India</p>
              </address>
            </div>
          </motion.div>
        </div>

        {/* FAQ Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-medium text-espresso mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg font-sans text-muted-foreground">
              Quick answers to common inquiries about our products and services.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-border p-6">
              <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                Which product is right for me?
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Our wellness concierge can provide personalized recommendations based on your 
                specific health goals and needs.
              </p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                How long until I see results?
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Consistency is key. Most users notice improvements within 2-4 weeks of 
                regular daily consumption.
              </p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                Are there any side effects?
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Our products are made with natural ingredients and are generally well-tolerated. 
                Consult your healthcare provider if you have specific concerns.
              </p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-lg font-serif font-medium text-espresso mb-2">
                Do you ship internationally?
              </h3>
              <p className="text-sm font-sans text-muted-foreground">
                Currently we ship within India. International shipping options are 
                coming soon.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}