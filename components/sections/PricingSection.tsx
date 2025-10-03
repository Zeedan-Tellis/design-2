'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';

const pricingItems = [
  { id: 1, title: 'Swedish Massage',     description: '50 Minute Session Packages', price: '$60' },
  { id: 2, title: 'Combination Massage', description: '60 Minute Session Packages', price: '$65' },
  { id: 3, title: 'Deep Tissue Massage', description: '45 Minute Session Packages', price: '$65' },
  { id: 4, title: 'Hot Stone Massage',   description: '55 Minute Session Packages', price: '$84' },
  { id: 5, title: 'Relaxing Massage',    description: '60 Minute Session Packages', price: '$55' },
];

const openingHours = [
  { day: 'Monday – Friday', time: '9:00 AM - 7:00 PM' },
  { day: 'Saturday',        time: '10:00 AM - 6:00 PM' },
  { day: 'Sunday',          time: 'Closed' },
];

export default function PricingSection() {
  return (
    <section id="pricing">
      <div className="m-6 md:m-16 lg:m-32">
        <div className="container mx-auto px-4">
          {/* Mobile: Stack vertically, Desktop: Flex layout with no gaps */}
          <div className="flex flex-row lg:flex-row lg:items-center">
            
            {/* Opening Hours (left) - smaller width */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-[30%] h-[40%] mb-6 lg:mb-0"
            >
              <div className="bg-[#EFA494] text-white p-6 md:p-8 h-full">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-6 h-6" />
                  <h5 className="text-2xl leading-tight font-semibold">Open Hours:</h5>
                </div>

                <p className="text-white/90 mb-6 leading-relaxed">
                  An magnis nulla dolor sapien augue porta iaculis a purus tempor magna
                  and vitae purus primis ipsum
                </p>

                <div className="space-y-4 mb-8">
                  {openingHours.map((h) => (
                    <div key={h.day}>
                      <h6 className="text-lg mb-1 leading-tight font-semibold">{h.day}</h6>
                      <span className="text-white/90">{h.time}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="bg-[#efa494] text-[#ffff] border border-[#ffff] hover:bg-white hover:text-black transition-all duration-400 rounded-none"
                >
                  <a href="/booking">Book Now</a>
                </Button>
              </div>
            </motion.div>

            {/* Center Image - larger width, hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block lg:w-[100%]"
            >
              <div
                className="h-full min-h-[500px] bg-cover bg-center"
                style={{ backgroundImage: "url(/images/image-05.jpg)" }}
              />
            </motion.div>

            {/* Pricing List (right) - smaller width */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full h-[40%] lg:w-[30%]"
            >
              <div className="bg-[#F6F1EA] px-8 h-full">
                <ul>
                  {pricingItems.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="
                        py-5 md:py-6
                        border-b border-dashed border-gray-500
                        last:border-b-0
                      "
                    >
                      <div className="flex items-start justify-between gap-4 text-gray-400">
                        <div className="flex-1">
                          <h6 className="text-lg font-semibold text-gray-500 leading-tight">
                            {item.title}
                          </h6>
                          <p className="text-sm text-gray-500">{item.description}</p>
                        </div>
                        <span className="text-xl font-medium text-gray-500 shrink-0">
                          {item.price}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}