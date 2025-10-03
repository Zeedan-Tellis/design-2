"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export default function ContactForm() {
  return (
    <section className="flex flex-col w-5/4 justify-center items-center">
      {/* Contact Details */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col gap-3 justify-start items-start"
      >
       

        <div className="flex flex-col">
          <h1 className="text-xl text-gray-500 mb-2 font-semibold">Our Location</h1>
          <p className="text-gray-600">121 King Street, Melbourne,</p>
          <p className="text-gray-600">Victoria 3000 Australia</p>
        </div>

        <div className="flex flex-col">
          <h1 className="text-xl text-gray-500 mb-2 font-semibold">Contact Info</h1>
          <p className="text-gray-600">
            <span className="font-semibold">Phone:</span> +12 3 3456 7890
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Email:</span> hello@yourdomain.com
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Skype:</span> support.spamagic
          </p>
        </div>

        <div className="flex flex-col">
          <h1 className="text-xl text-gray-500 mb-2 font-semibold">Working Hours</h1>
          <p className="text-gray-600">
            <span className="font-semibold">Mon – Fri:</span> 9:00 AM - 7:00 PM
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Saturday:</span> 9:00 AM - 6:00 PM
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Sunday:</span> Closed
          </p>
        </div>
      </motion.div>
    </section>
  );
}
