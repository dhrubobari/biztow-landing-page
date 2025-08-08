import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp,
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Building Powerful Brands',
    'Creative Content & Animation',
    'Digital Landscape Mastery',
    'Customer Relationships',
    'Experiential Marketing',
    'Production & Implementation'
  ];

  const legalLinks = [
    'Privacy Policy',
    'Terms of Service',
    'Cookie Policy',
    'Data Protection'
  ];

  return (
    <footer className="bg-gradient-to-b from-biztow-charcoal to-biztow-dark-navy border-t border-biztow-teal/20 relative overflow-hidden">
      {/* Background Effects with Brand Gradient */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{
          background: 'linear-gradient(135deg, #FF7A7A 0%, #00a1a1 100%)'
        }}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{
          background: 'linear-gradient(135deg, #FF7A7A 0%, #00a1a1 100%)'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-20">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <motion.div 
                className="flex items-center space-x-3 mb-8"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 gradient-brand rounded-2xl flex items-center justify-center glow-brand-soft">
                  <span className="text-biztow-white font-black text-xl tracking-tight">B</span>
                </div>
                <span className="text-3xl font-black text-biztow-white tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>Biztow</span>
              </motion.div>
              <p className="text-biztow-light-gray mb-8 leading-relaxed font-light">
                Your dedicated partner in cinematic business transformation. We tow away your concerns 
                and drive extraordinary growth through integrated, innovative solutions that create lasting impact.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4">
                <motion.div 
                  className="flex items-center space-x-3 text-biztow-light-gray group cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Mail className="w-5 h-5 text-biztow-teal group-hover:glow-brand-soft transition-all duration-300" />
                  <span className="group-hover:text-biztow-teal transition-colors duration-300 font-medium">hello@biztow.com</span>
                </motion.div>
                <motion.div 
                  className="flex items-center space-x-3 text-biztow-light-gray group cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Phone className="w-5 h-5 text-biztow-teal group-hover:glow-brand-soft transition-all duration-300" />
                  <span className="group-hover:text-biztow-teal transition-colors duration-300 font-medium">+1 (555) 123-4567</span>
                </motion.div>
                <motion.div 
                  className="flex items-center space-x-3 text-biztow-light-gray group cursor-pointer"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <MapPin className="w-5 h-5 text-biztow-teal group-hover:glow-brand-soft transition-all duration-300" />
                  <span className="group-hover:text-biztow-teal transition-colors duration-300 font-medium">New York, NY 10001</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-xl font-black text-biztow-white mb-8 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>Quick Links</h3>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.button
                      onClick={() => scrollToSection(link.href)}
                      className="text-biztow-light-gray hover:text-biztow-teal transition-colors duration-300 block font-medium tracking-wide"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {link.name}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-black text-biztow-white mb-8 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>Our Services</h3>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={index}>
                    <motion.span 
                      className="text-biztow-light-gray hover:text-biztow-teal transition-colors duration-300 cursor-pointer block font-medium tracking-wide"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {service}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter & Social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-xl font-black text-biztow-white mb-8 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>Stay Connected</h3>
              <p className="text-biztow-light-gray mb-6 font-light leading-relaxed">
                Subscribe to our newsletter for cinematic business insights and transformation updates.
              </p>
              
              <div className="space-y-6">
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-l-2xl bg-biztow-navy-light/50 border border-biztow-teal/30 text-biztow-white placeholder:text-biztow-light-gray/50 focus:outline-none focus:border-biztow-teal transition-colors duration-300 font-medium"
                  />
                  <Button className="gradient-brand text-biztow-white font-bold rounded-l-none rounded-r-2xl px-6 border-glow-brand hover:glow-brand transition-all duration-300">
                    Subscribe
                  </Button>
                </div>
                
                {/* Social Media */}
                <div>
                  <p className="text-sm text-biztow-light-gray mb-4 font-medium tracking-wide">Follow our cinematic journey:</p>
                  <div className="flex space-x-4">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-2 border-biztow-teal/30 text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white hover:border-biztow-teal transition-all duration-300"
                      >
                        {/* <Linkedin className="w-5 h-5" /> */}
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-2 border-biztow-teal/30 text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white hover:border-biztow-teal transition-all duration-300"
                      >
                        {/* <Twitter className="w-5 h-5" /> */}
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-2 border-biztow-teal/30 text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white hover:border-biztow-teal transition-all duration-300"
                      >
                        {/* <Instagram className="w-5 h-5" /> */}
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <Separator className="bg-biztow-teal/20" />

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-biztow-light-gray text-sm font-light">
                © 2024 Biztow. All rights reserved. Crafted with cinematic precision.
              </p>
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center md:justify-end space-x-8 text-sm">
              {legalLinks.map((link, index) => (
                <motion.button
                  key={index}
                  className="text-biztow-light-gray hover:text-biztow-teal transition-colors duration-300 font-medium tracking-wide"
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {link}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <Button
          onClick={scrollToTop}
          className="w-14 h-14 rounded-full gradient-brand text-biztow-white cinematic-shadow glow-brand-soft hover:glow-brand transition-all duration-300 group"
          size="sm"
        >
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
        </Button>
      </motion.div>
    </footer>
  );
}