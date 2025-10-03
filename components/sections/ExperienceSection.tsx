'use client'

import { motion } from 'framer-motion'


export default function ExperienceSection() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  const imageVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.7
      }
    }
  }

  return (
    <section id="experience" className="mb-18 mx-36">
      <div className=" flex flex-col justify-center items-center">
        

        {/* ABOUT IMAGE */}
        <motion.div 
          className="flex flex-row"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mb-15">
            <div className="img-block">
              <motion.img 
                className="img-fluid" 
                src="/images/image-12.jpg" 
                alt="about-image" 
                variants={imageVariants}
              />
            </div>
          </div>
        </motion.div>

        {/* ABOUT BOXES WRAPPER */}
<motion.div
  className="w-full"
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
>
  <div className="mx-auto max-w-6xl flex flex-row items-start md:items-center justify-between gap-10 md:gap-14">
    {/* ABOUT BOX #1 */}
    <motion.div
      className="flex items-start gap-5 md:gap-6 flex-1"
      variants={itemVariants}
    >
      {/* Icon */}
      <div className="text-[#EFA494] leading-none">
        <span className="">icon-1</span>
      </div>

      {/* Text */}
      <div className="max-w-[320px]">
        <h5 className="h5-xs text-slate-700 font-semibold mb-1">Safety Standards</h5>
        <p className="text-slate-500">
          Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus
        </p>
      </div>
    </motion.div>

    {/* ABOUT BOX #2 */}
    <motion.div
      className="flex items-start gap-5 md:gap-6 flex-1"
      variants={itemVariants}
    >
      {/* Icon */}
      <div className="shrink-0 text-[#EFA494] leading-none">
        <span className="">icon-2</span>
      </div>

      {/* Text */}
      <div className="max-w-[320px]">
        <h5 className="h5-xs text-slate-700 font-semibold mb-1">Lifestyle Program</h5>
        <p className="text-slate-500">
          Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus
        </p>
      </div>
    </motion.div>

    {/* ABOUT BOX #3 */}
    <motion.div
      className="flex items-start gap-5 md:gap-6 flex-1"
      variants={itemVariants}
    >
      {/* Icon */}
      <div className="shrink-0 text-[#EFA494] leading-none">
        <span className="">icon-3</span>
      </div>

      {/* Text */}
      <div className="max-w-[320px]">
        <h5 className="h5-xs text-slate-700 font-semibold mb-1">Gift Cards</h5>
        <p className="text-slate-500">
          Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus
        </p>
      </div>
    </motion.div>
  </div>
</motion.div>
    </div>
    </section>
  )
}