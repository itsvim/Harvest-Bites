import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-linen border-t border-border mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-2xl font-serif font-medium text-espresso mb-4">
              Harvest Bites
            </h3>
            <p className="text-sm font-sans text-muted-foreground leading-relaxed">
              Functional food platform grounded in modern heritage, quiet luxury, and scientific authority.
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-1">
            <h4 className="text-sm font-serif font-medium text-espresso mb-4 uppercase tracking-wider">
              Explore
            </h4>
            <nav className="space-y-2">
              <Link href="/philosophy" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Philosophy
              </Link>
              <Link href="/benefits" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Benefits
              </Link>
              <Link href="/shop" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Shop
              </Link>
              <Link href="/references" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Scientific References
              </Link>
              <Link href="/contact" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div className="col-span-1">
            <h4 className="text-sm font-serif font-medium text-espresso mb-4 uppercase tracking-wider">
              Legal
            </h4>
            <nav className="space-y-2">
              <Link href="/privacy" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Terms of Service
              </Link>
              <Link href="/shipping" className="block text-sm font-sans text-muted-foreground hover:text-espresso transition-colors">
                Shipping & Returns
              </Link>
            </nav>
          </div>
        </div>

        {/* Compliance Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-200 opacity-15 flex items-center justify-center">
                <span className="text-xs font-sans text-gray-600">FSSAI</span>
              </div>
              <div className="text-xs font-sans text-muted-foreground">
                <p>FSSAI License No: 12345678901234</p>
                <p className="mt-1">Manufactured in a facility that processes nuts, dairy, and gluten.</p>
              </div>
            </div>
            
            <div className="text-xs font-sans text-muted-foreground text-center lg:text-right">
              <p>&copy; {currentYear} Harvest Bites. All rights reserved.</p>
              <p className="mt-1">These statements have not been evaluated by any regulatory authority.</p>
              <p className="mt-1">This product is not intended to diagnose, treat, cure, or prevent any disease.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}