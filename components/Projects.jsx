'use client';
import { motion } from 'framer-motion';

export default function Projects() {
  return (
    <section className='py-20 px-6'>
      <h2 className='text-3xl font-bold text-center mb-10'>Projects</h2>
      <motion.div whileHover={{y:-6}} className='max-w-md mx-auto p-6 border rounded-xl'>
        <h3 className='font-semibold'>Gulabidhaga</h3>
        <p className='text-sm text-gray-500'>Shopify D2C Brand</p>
      </motion.div>
    </section>
  );
}