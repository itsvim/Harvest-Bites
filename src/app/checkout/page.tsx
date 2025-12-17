'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Checkout() {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  const orderSummary = {
    subtotal: 2797,
    shipping: 150,
    total: 2947,
    items: [
      { name: 'Brain Health Biscuits', quantity: 2, price: 899 },
      { name: 'Gut Health Biscuits', quantity: 1, price: 999 }
    ]
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
            Checkout
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-lg font-sans text-muted-foreground"
          >
            Complete your order in just a few steps.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Contact Information */}
            <section className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Contact Information
              </h2>
              <div className="space-y-4">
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
                  />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Shipping Address
              </h2>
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
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className="block text-sm font-sans text-muted-foreground mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="Street address"
                  />
                </div>
                <div>
                  <label htmlFor="apartment" className="block text-sm font-sans text-muted-foreground mb-2">
                    Apartment (optional)
                  </label>
                  <input
                    type="text"
                    id="apartment"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="Apartment, suite, etc."
                  />
                </div>
                <div>
                  <label htmlFor="city" className="block text-sm font-sans text-muted-foreground mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label htmlFor="state" className="block text-sm font-sans text-muted-foreground mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="State"
                  />
                </div>
                <div>
                  <label htmlFor="pincode" className="block text-sm font-sans text-muted-foreground mb-2">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    id="pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="PIN code"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-sans text-muted-foreground mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="Phone number"
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="border border-border p-8">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Payment
              </h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-sans text-muted-foreground mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiry" className="block text-sm font-sans text-muted-foreground mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      id="expiry"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-sans text-muted-foreground mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                      placeholder="123"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="nameOnCard" className="block text-sm font-sans text-muted-foreground mb-2">
                    Name on Card
                  </label>
                  <input
                    type="text"
                    id="nameOnCard"
                    name="nameOnCard"
                    value={formData.nameOnCard}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-linen text-espresso font-sans focus:outline-none focus:border-muted-gold transition-colors"
                    placeholder="Name as it appears on card"
                  />
                </div>
              </div>
            </section>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <Link
                href="/cart"
                className="text-sm font-sans text-espresso hover:text-muted-gold transition-colors"
              >
                ← Return to Cart
              </Link>
              <button className="px-8 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300">
                Complete Order
              </button>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div className="border border-border p-6">
              <h2 className="text-2xl font-serif font-medium text-espresso mb-6">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                {orderSummary.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm font-sans">
                    <span className="text-muted-foreground">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-espresso">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-4">
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-espresso">₹{orderSummary.subtotal}</span>
                </div>
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-espresso">₹{orderSummary.shipping}</span>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-serif">
                    <span className="text-espresso">Total</span>
                    <span className="text-espresso font-medium">₹{orderSummary.total}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="bg-secondary p-6">
              <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                Secure Checkout
              </h3>
              <p className="text-sm font-sans text-muted-foreground mb-4">
                Your payment information is encrypted and secure. We never store your full card details.
              </p>
              <div className="flex items-center gap-2 text-xs font-sans text-muted-foreground">
                <span>🔒 SSL Secured</span>
                <span>•</span>
                <span>🛡️ Protected</span>
              </div>
            </div>

            {/* Support */}
            <div className="text-xs font-sans text-muted-foreground">
              <p className="mb-2">
                <strong>Need help?</strong> Contact our wellness concierge
              </p>
              <p>
                Email: support@harvestbites.com<br />
                Phone: +91 1234567890
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AppShell>
  );
}