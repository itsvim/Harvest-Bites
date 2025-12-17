'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';

export default function Cart() {
  // Sample cart data - in a real app this would come from state management
  const cartItems = [
    {
      id: 1,
      name: 'Brain Health Biscuits',
      price: 899,
      quantity: 2,
      packSize: '30 biscuits',
      subtotal: 1798
    },
    {
      id: 2,
      name: 'Gut Health Biscuits',
      price: 999,
      quantity: 1,
      packSize: '30 biscuits',
      subtotal: 999
    }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = 150;
  const total = subtotal + shipping;

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <header className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl md:text-5xl font-serif font-medium text-espresso mb-4"
          >
            Your Cart
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-lg font-sans text-muted-foreground"
          >
            Review your selected items before proceeding to checkout.
          </motion.p>
        </header>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center py-20"
          >
            <h2 className="text-2xl font-serif font-medium text-espresso mb-4">
              Your cart is empty
            </h2>
            <p className="text-lg font-sans text-muted-foreground mb-8">
              Begin your wellness journey by exploring our collection.
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider hover:bg-muted-gold transition-colors duration-300"
            >
              Shop Collection
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="border border-border">
                {cartItems.map((item, index) => (
                  <div key={item.id} className={`p-6 ${index < cartItems.length - 1 ? 'border-b border-border' : ''}`}>
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-24 h-24 bg-muted flex items-center justify-center">
                        <span className="text-sm text-muted-foreground font-sans">Image</span>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div>
                          <h3 className="text-lg font-serif font-medium text-espresso">
                            {item.name}
                          </h3>
                          <p className="text-sm font-sans text-muted-foreground">
                            {item.packSize}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-sans text-muted-foreground">Quantity:</span>
                            <div className="flex items-center border border-border">
                              <button className="px-3 py-1 text-espresso hover:bg-muted transition-colors">
                                −
                              </button>
                              <span className="px-4 py-1 text-espresso font-sans">
                                {item.quantity}
                              </span>
                              <button className="px-3 py-1 text-espresso hover:bg-muted transition-colors">
                                +
                              </button>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-lg font-serif font-medium text-espresso">
                              ₹{item.subtotal}
                            </p>
                            <p className="text-sm font-sans text-muted-foreground">
                              ₹{item.price} each
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <Link
                            href={`/products/${item.name.toLowerCase().replace(/\s+/g, '-')}-biscuits`}
                            className="text-sm font-sans text-espresso hover:text-muted-gold transition-colors"
                          >
                            View Details
                          </Link>
                          <button className="text-sm font-sans text-muted-foreground hover:text-destructive transition-colors">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <Link
                  href="/shop"
                  className="text-sm font-sans text-espresso hover:text-muted-gold transition-colors"
                >
                  ← Continue Shopping
                </Link>
                <button className="text-sm font-sans text-destructive hover:text-muted-foreground transition-colors">
                  Clear Cart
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
                
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-sans">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-espresso">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm font-sans">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-espresso">₹{shipping}</span>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg font-serif">
                      <span className="text-espresso">Total</span>
                      <span className="text-espresso font-medium">₹{total}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <Link
                    href="/checkout"
                    className="block w-full px-6 py-3 bg-espresso text-linen font-sans text-sm uppercase tracking-wider text-center hover:bg-muted-gold transition-colors duration-300"
                  >
                    Proceed to Checkout
                  </Link>
                  
                  <Link
                    href="/shop"
                    className="block w-full px-6 py-3 border border-espresso text-espresso font-sans text-sm uppercase tracking-wider text-center hover:bg-espresso hover:text-linen transition-colors"
                  >
                    Add More Items
                  </Link>
                </div>
              </div>

              {/* Support */}
              <div className="bg-secondary p-6">
                <h3 className="text-lg font-serif font-medium text-espresso mb-3">
                  Need Assistance?
                </h3>
                <p className="text-sm font-sans text-muted-foreground mb-4">
                  Our wellness concierge is available to help you select the right products for your needs.
                </p>
                <Link
                  href="/contact"
                  className="text-sm font-sans text-espresso hover:text-muted-gold transition-colors"
                >
                  Contact Support →
                </Link>
              </div>

              {/* Shipping Info */}
              <div className="text-xs font-sans text-muted-foreground">
                <p className="mb-2">
                  <strong>Shipping:</strong> Free shipping on orders above ₹2,000
                </p>
                <p className="mb-2">
                  <strong>Delivery:</strong> 5-7 business days
                </p>
                <p>
                  <strong>Returns:</strong> 30-day return policy for unopened items
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </AppShell>
  );
}