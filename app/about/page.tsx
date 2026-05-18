'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Award, Users, Globe, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About ModernStore
              </h1>
              <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
                Your premier destination for premium electronics and tech products. 
                We&apos;re committed to delivering exceptional quality, innovation, and customer service.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Info */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Founded with a passion for technology and innovation, ModernStore has been serving 
                customers worldwide since 2020. We believe that everyone deserves access to high-quality, 
                cutting-edge products at fair prices.
              </p>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                What started as a small vision has grown into a trusted platform where thousands of 
                customers find exactly what they need. We carefully curate our product selection to 
                ensure every item meets our rigorous quality standards.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                Today, we continue to innovate and expand our offerings, always keeping our customers 
                at the heart of everything we do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 border border-border/40 flex items-center justify-center"
            >
              <div className="text-center">
                <Zap className="w-24 h-24 text-primary/40 mx-auto mb-4" />
                <p className="text-foreground/40 font-medium">Premium Products Showcase</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              These principles guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Quality First',
                description: 'We only stock products that meet our high standards'
              },
              {
                icon: Users,
                title: 'Customer Focused',
                description: 'Your satisfaction is our top priority'
              },
              {
                icon: Globe,
                title: 'Global Reach',
                description: 'Serving customers across the world'
              },
              {
                icon: Zap,
                title: 'Innovation',
                description: 'Constantly improving our platform and services'
              }
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-xl border border-border/40 bg-card hover:border-border/60 transition-all text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-foreground/60">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '10K+', label: 'Happy Customers' },
              { number: '500+', label: 'Premium Products' },
              { number: '24/7', label: 'Customer Support' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl border border-border/40 bg-card text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-foreground/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Developer Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-border/40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Built with Excellence
            </h2>
            <p className="text-lg text-foreground/60 mb-8">
              This modern e-commerce platform was thoughtfully designed and developed by
            </p>
            <div className="inline-block p-6 rounded-xl border border-primary/20 bg-primary/5">
              <p className="text-2xl font-bold text-primary">Aryan Chaudhary</p>
              <p className="text-foreground/60 mt-2">Full Stack Developer & Designer</p>
              <p className="text-sm text-foreground/50 mt-4">
                Crafted with attention to detail, modern design principles, and best practices in web development.
              </p>
            </div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative rounded-2xl bg-gradient-to-r from-primary to-accent p-12 md:p-16 overflow-hidden text-center"
          >
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Experience the Difference?
              </h2>
              <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
                Start shopping our collection of premium products today.
              </p>
              <Link href="/products">
                <Button size="lg" variant="secondary" className="rounded-lg font-semibold">
                  Shop Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
