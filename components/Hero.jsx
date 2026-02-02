'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className='min-h-screen flex items-center justify-center text-center px-6'>
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
        <h1 className='text-4xl md:text-6xl font-bold'>Shopify Developer & Digital Marketer</h1>
        <p className='mt-4 text-gray-600'>I build & scale high-converting Shopify stores.</p>
      </motion.div>
    </section>
  );
}