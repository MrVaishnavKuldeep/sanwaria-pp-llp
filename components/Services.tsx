'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Waves, Container, Wrench, Building } from 'lucide-react'

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: Waves,
      title: 'PVC / CPVC / UPVC Pipes',
      description: 'High-quality, durable pipes for all applications. ISI certified and tested for longevity.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Container,
      title: 'Water Storage Tanks',
      description: 'Premium water tanks with UV protection and food-grade materials for safe storage.',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Wrench,
      title: 'Plumbing & Pipe Fittings',
      description: 'Complete range of fittings, valves, and accessories for seamless installations.',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: Building,
      title: 'Infrastructure Supplies',
      description: 'Comprehensive solutions for large-scale residential and commercial projects.',
      color: 'from-purple-500 to-purple-600',
    },
  ]

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Products & Services
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for all your piping and water storage needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${service.color} p-8 text-white transition-all duration-300 group-hover:shadow-2xl`}>
                <service.icon className="w-12 h-12 mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3 text-center">
                  {service.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-center">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}