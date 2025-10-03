'use client'

import { motion } from 'framer-motion'
import HeadingSection from './HeadingSection'
import { FaSpa, FaLeaf, FaGift } from 'react-icons/fa'
import Image from 'next/image'

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function ExperienceSection({ watermark, title, description }: HeadingSectionProps) {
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
    <section id="experience" className="bg-color-01 wide-60 about-section division">
      <div className="container">
        <HeadingSection
          watermark={watermark}
          title={title}
          description={description}
        />

        {/* ABOUT IMAGE */}
        <div className="row">	
          <div className="col-md-12">
            <motion.div 
              className="img-block"
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Image 
                className="img-fluid" 
                src="/images/image-12.jpg" 
                alt="about-image"
                width={1200}
                height={600}
                priority
              />
            </motion.div>
          </div>
        </div>

        {/* ABOUT BOXES WRAPPER */}
        <motion.div
          className="abox-1-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="row d-flex align-items-center ">
            {/* ABOUT BOX #1 */}		
            <div className="col-md-4">
              <motion.div className="flex" variants={itemVariants}>
                {/* Icon - Larger size */} 
                <div className="abox-1-ico ico-120 txt-color-03">
                  <FaSpa size={80} />
                </div>

                {/* Text */}
                <div className="abox-1-txt">
                  <h5 className="h5-xl txt-color-01">Safety Standards</h5>
                  <p className="txt-color-01">Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus</p>
                </div>
              </motion.div>
            </div>

            {/* ABOUT BOX #2 */}		
            <div className="col-md-4">
              <motion.div className=" flex" variants={itemVariants}>
                {/* Icon - Larger size */} 
                <div className="abox-1-ico ico-120 txt-color-03">
                  <FaLeaf size={80} />
                </div>

                {/* Text */}
                <div className="abox-1-txt">
                  <h5 className="h5-xl txt-color-01">Lifestyle Program</h5>
                  <p className="txt-color-01">Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus</p>
                </div>
              </motion.div>
            </div>

            {/* ABOUT BOX #3 */}		
            <div className="col-md-4">
              <motion.div className=" flex" variants={itemVariants}>
                {/* Icon - Larger size */} 
                <div className="abox-1-ico ico-120 txt-color-03">
                  <FaGift size={80} />
                </div>

                {/* Text */}
                <div className="abox-1-txt">
                  <h5 className="h5-xl txt-color-01">Gift Cards</h5>
                  <p className="txt-color-01">Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus</p>
                </div>
              </motion.div>
            </div>
          </div>  {/* End row */} 
        </motion.div>	  {/* END ABOUT BOXES WRAPPER */}
      </div>	   {/* End container */}
    </section>
  )
}