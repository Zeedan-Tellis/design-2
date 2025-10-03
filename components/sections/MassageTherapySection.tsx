'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';


const services = [
  {
    id: 1,
    title: "Combination Massage",
    description: "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-13.jpg",
    link: "/services/massage"
  },
  {
    id: 2,
    title: "Special Care Solutions",
    description: "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "../images/serv-14.jpg",
    link: "/services/care"
  },
  {
    id: 3,
    title: "Relaxing & Body Treatments",
    description: "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-15.jpg",
    link: "/services/treatments"
  },
  {
    id: 4,
    title: "Oils & Aromatherapy",
    description: "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-16.jpg",
    link: "/services/aromatherapy"
  }
];

export default function MassageTherapySection() {
  return (
    <section id="services" className="relative py-20 bg-background">
      
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Transparent Header */}
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-rouge-script text-muted-foreground/10 mb-2 tra-header">
              Our Services
            </h2>

            {/* Main Title */}
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-rouge-script text-foreground mb-6 leading-tight">
              The Art Of Natural Beauty
            </h3>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor 
              primis libero tempus, blandit a cursus varius at magna tempor
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group bg-white hover:shadow-lg transition-all duration-300 overflow-hidden border-0 shadow-md">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="aspect-[4/3] bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${service.image})` }}
                  >
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>

                {/* Content */}
                <CardContent className="p-6 text-center">
                  {/* Title */}
                  <h5 className="text-xl font-medium text-foreground mb-3 font-inter group-hover:text-primary transition-colors">
                    {service.title}
                  </h5>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-white transition-colors font-inter"
                    >
                      <a href={service.link}>
                        Find Out More
                      </a>
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}