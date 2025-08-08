import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight, ExternalLink } from 'lucide-react';
import FloatingShapes from './FloatingShapes';
// import FloatingShapes from './FloatingShapes';

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-biztow-charcoal">
      {/* Floating 3D Shapes Background */}
      {/* <FloatingShapes /> */}
      <FloatingShapes />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0, 161, 161, 0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center space-y-12">
          {/* Main Biztow Logo and Branding */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Biztow Logo */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="w-16 h-16 bg-gradient-to-br from-biztow-brand-dark-teal to-biztow-brand-teal rounded-2xl flex items-center justify-center glow-teal-soft"
              >
                <span className="text-biztow-white font-black text-2xl tracking-tight">B</span>
              </motion.div>
              <div className="w-3 h-3 bg-biztow-teal rounded-full glow-teal"></div>
            </div>

            {/* Main Biztow Text */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-8xl lg:text-9xl font-black text-biztow-white leading-none tracking-tighter"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Biztow
            </motion.h1>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-2"
            >
              <p className="text-lg font-medium text-biztow-light-gray tracking-[0.3em] uppercase">
                TOWING YOUR CONCERN
              </p>
              <p className="text-xl text-biztow-light-gray font-light tracking-wide">
                Integrated Business Solutions
              </p>
            </motion.div>
          </motion.div>

          {/* Description Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <p className="text-xl text-biztow-light-gray leading-relaxed font-light">
              At Biztow, we're more than just a service provider—we're your dedicated partners in navigating 
              the complexities of today's business landscape. We specialize in providing a seamless suite of 
              integrated solutions, from crafting compelling brands to implementing cutting-edge digital strategies, 
              all tailored to the unique needs of your business.
            </p>
            <p className="text-lg text-biztow-medium-gray leading-relaxed font-light">
              Consider us your trusted ally, ready to "tow" away your business concerns and drive you towards sustainable growth.
            </p>
          </motion.div>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button 
              size="lg" 
              className="gradient-teal text-biztow-white font-bold px-12 py-6 text-lg group border-glow-teal hover:glow-teal transition-all duration-300 tracking-wide rounded-2xl"
              onClick={() => scrollToSection('#services')}
            >
              Discover Our Solutions
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-biztow-teal/50 text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white px-12 py-6 text-lg font-semibold transition-all duration-300 tracking-wide rounded-2xl group backdrop-blur-sm"
              onClick={() => scrollToSection('#about')}
            >
              <ExternalLink className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
              Transform Your Business
            </Button>
          </motion.div>

          {/* Website Link */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex items-center justify-center space-x-3 pt-8"
          >
            <div className="w-8 h-8 border border-biztow-teal/30 rounded-full flex items-center justify-center">
              <ArrowRight className="w-4 h-4 text-biztow-teal" />
            </div>
            <p className="text-sm text-biztow-light-gray tracking-wide">
              Check our website
              <br />
              <span className="text-biztow-teal font-medium">www.biztow.com</span>
            </p>
          </motion.div>

          {/* Social Media Handle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="absolute bottom-8 right-8"
          >
            <p className="text-sm text-biztow-medium-gray tracking-wide">
              @weblabmedia
            </p>
          </motion.div>

          {/* Large Background B */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{
              fontSize: '800px',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 900,
              color: '#00a1a1',
              lineHeight: 0.8,
              zIndex: -1,
            }}
          >
            B
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-biztow-charcoal to-transparent pointer-events-none" />
    </section>
  );
}