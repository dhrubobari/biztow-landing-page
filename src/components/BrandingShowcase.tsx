import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

export default function BrandingShowcase() {
  return (
    <section className="py-32 bg-gradient-to-b from-biztow-charcoal to-black relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Creative professional working on brand design"
          className="w-full h-full object-cover opacity-20"
          style={{
            filter: 'contrast(1.3) brightness(0.4) saturate(0.8)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/50" />
      </div>

      {/* Large Background B */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 0.08, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none"
        style={{
          fontSize: '600px',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 900,
          color: '#00a1a1',
          lineHeight: 0.8,
          zIndex: 1,
        }}
      >
        B
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-biztow-light-gray text-lg font-light leading-relaxed"
              >
                Make yourself stand out
                <br />
                by creating a cool & unique style that shows who you are!
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-7xl lg:text-8xl font-black text-biztow-white leading-none tracking-tighter"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                BUILDING
                <br />
                BRANDS
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6"
            >
              <p className="text-biztow-light-gray text-lg font-light leading-relaxed max-w-xl">
                From conceptual design to comprehensive brand implementation, we craft identities 
                that resonate with your audience and amplify your unique value proposition in the marketplace.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-biztow-teal rounded-full glow-teal-soft"></div>
                  <span className="text-biztow-light-gray font-medium">Strategic Brand Positioning</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-biztow-teal rounded-full glow-teal-soft"></div>
                  <span className="text-biztow-light-gray font-medium">Visual Identity Systems</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-biztow-teal rounded-full glow-teal-soft"></div>
                  <span className="text-biztow-light-gray font-medium">Brand Experience Design</span>
                </div>
              </div>

              <Button 
                size="lg" 
                className="gradient-teal text-biztow-white font-bold px-10 py-4 text-lg group border-glow-teal hover:glow-teal transition-all duration-300 tracking-wide rounded-xl"
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Brand Services
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Floating Elements */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Abstract Brand Elements */}
            <div className="relative">
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-80 h-80 bg-gradient-to-br from-biztow-teal/20 to-biztow-brand-light-teal/10 rounded-full border border-biztow-teal/30 glow-teal-soft"
              />
              
              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -3, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-16 right-16 w-40 h-40 bg-gradient-to-br from-biztow-brand-light-teal/15 to-transparent rounded-full border border-biztow-teal/20"
              />

              <motion.div
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
                className="absolute bottom-20 left-20 w-24 h-24 bg-biztow-teal/30 rounded-2xl glow-teal-soft"
              />

              {/* Central Brand Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <div className="w-20 h-20 gradient-teal rounded-3xl flex items-center justify-center glow-teal">
                  <span className="text-biztow-white font-black text-3xl">B</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}