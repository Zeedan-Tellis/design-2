'use client'

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Instagram, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background border-t mx-34 border-border">
      <div className="container mx-auto px-4 py-16">
        {/* FOOTER CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* FOOTER INFO (xl=5, lg=4, md=6) */}
          <div className="md:col-span-6 lg:col-span-4 xl:col-span-5">
            <div className="mb-10">
              {/* Retina-ready logo */}
              <Image
                src="/images/logo-01.png"
                alt="Spa Magic Logo"
                width={204}
                height={60}
                className="h-16 w-auto mb-6"
                priority
              />

              {/* Contacts */}
              <div className="text-muted-foreground font-inter space-y-1">
                <p>121 King Street, Melbourne,</p>
                <p>Victoria 3000 Australia</p>
                <p className="mt-4">
                  E:{' '}
                  <Link
                    href="mailto:hello@yourdomain.com"
                    className="hover:text-primary transition-colors"
                  >
                    hello@yourdomain.com
                  </Link>
                </p>
                <p>P: +12 9 8765 4321</p>
              </div>
            </div>
          </div>

          {/* ABOUT US LINKS (xl=2, lg=2, md=3) */}
          <div className="md:col-span-3 lg:col-span-2 xl:col-span-2">
            <div className="mb-10">
              <h6 className=" text-gray-500 text-2xl mb-4 leading-tight">
                About Us
              </h6>
              <ul className="space-y-2 text-muted-foreground font-inter">
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/career" className="hover:text-primary transition-colors">
                    Career
                  </Link>
                </li>
                <li>
                  <Link href="/advertising" className="hover:text-primary transition-colors">
                    Advertising
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-primary transition-colors">
                    Reviews
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* USEFUL LINKS (xl=2, lg=2, md=3) */}
          <div className="md:col-span-3 lg:col-span-2 xl:col-span-2">
            <div className="mb-10">
              <h6 className=" text-gray-500 text-2xl mb-4 leading-tight">
                Useful Links
              </h6>
              <ul className="space-y-2 text-muted-foreground font-inter">
                <li>
                  <Link href="/location" className="hover:text-primary transition-colors">
                    Location
                  </Link>
                </li>
                <li>
                  <Link href="/faqs" className="hover:text-primary transition-colors">
                    Help & FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="hover:text-primary transition-colors">
                    Appointments
                  </Link>
                </li>
                <li>
                  <Link href="/membership" className="hover:text-primary transition-colors">
                    Membership
                  </Link>
                </li>
                <li>
                  <Link href="/gift-cards" className="hover:text-primary transition-colors">
                    Gift Cards
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* NEWSLETTER (xl=3, lg=4, md=12) */}
          <div className="md:col-span-12 lg:col-span-4 xl:col-span-3">
            <div className="mb-6">
              <h6 className=" text-gray-500 text-2xl mb-2 leading-tight">
                Subscribe Us:
              </h6>
              <p className="text-muted-foreground font-inter mb-4">
                Stay up to date with our latest news and our new products
              </p>

              {/* Input group style */}
              <form
                className="relative"
                onSubmit={(e) => {
                  e.preventDefault();
                  // handle submit here if needed
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email Address
                </label>
                <Input
                  id="newsletter-email"
                  type="email"
                  placeholder="Email Address"
                  required
                  className="font-inter pr-12"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary hover:bg-accent"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              {/* Notification placeholder (ARIA live region) */}
              <p className="sr-only" aria-live="polite" id="newsletter-note"></p>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-border pt-6 mt-2">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-muted-foreground">
            {/* COPYRIGHT (left) */}
            <p className="font-inter">&copy; 2024 Spa Magic. All Rights Reserved</p>

            {/* SOCIAL LINKS (right) */}
            <ul className="flex items-center gap-6">
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                  <span className="hidden sm:inline">Facebook</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-4 w-4" />
                  <span className="hidden sm:inline">Twitter</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                  <span className="hidden sm:inline">Instagram</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                  aria-label="Yelp"
                >
                  {/* Yelp icon */}
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.16 12.594c0-1.778-.427-3.33-1.281-4.656-.854-1.326-2.031-2.354-3.531-3.084s-3.166-.948-4.994-.594c-1.828.354-3.479 1.135-4.953 2.344s-2.484 2.708-3.047 4.5c-.563 1.792-.417 3.677.438 5.656s2.25 3.594 4.094 4.781c1.844 1.188 3.938 1.719 6.281 1.594s4.5-.729 6.469-2.094c1.969-1.365 3.365-3.198 4.188-5.5.823-2.302.854-4.739.094-7.313z"/>
                  </svg>
                  <span className="hidden sm:inline">Yelp</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
