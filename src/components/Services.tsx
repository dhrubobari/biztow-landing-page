import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  Palette, 
  Video, 
  Globe, 
  Users, 
  Zap, 
  Cog,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: Palette,
      title: "Building Powerful Brands",
      description: "Create unforgettable brand identities with cinematic visual storytelling, consistent guidelines, and strategic positioning that commands attention.",
      features: ["Brand Strategy", "Cinematic Design", "Brand Guidelines", "Visual Identity"],
      gradient: "from-purple-600 via-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      icon: Video,
      title: "Creative Content & Animation",
      description: "Engage audiences with dynamic motion graphics, cinematic storytelling, and content that brings your brand to life with dramatic impact.",
      features: ["Motion Graphics", "Cinematic Production", "Storytelling", "Animation"],
      gradient: "from-orange-600 via-red-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      icon: Globe,
      title: "Digital Landscape Mastery",
      description: "Dominate the digital realm with stunning websites, precision SEO, targeted campaigns, and analytics that drive measurable results.",
      features: ["Web Design", "SEO Mastery", "Digital Campaigns", "Advanced Analytics"],
      gradient: "from-blue-600 via-cyan-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      icon: Users,
      title: "Customer Relationships",
      description: "Build powerful connections through innovative loyalty programs, exceptional support, and community experiences that create lasting bonds.",
      features: ["Loyalty Programs", "Customer Excellence", "Community Building", "CRM Innovation"],
      gradient: "from-green-600 via-emerald-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      icon: Zap,
      title: "Experiential Marketing",
      description: "Create immersive, cinematic brand experiences through dramatic pop-ups, live demonstrations, and interactive campaigns with lasting impact.",
      features: ["Cinematic Pop-ups", "Live Experiences", "Event Marketing", "Interactive Campaigns"],
      gradient: "from-yellow-600 via-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      icon: Cog,
      title: "Production & Implementation",
      description: "Execute your vision flawlessly with premium production, digital asset creation, and strategic implementation that exceeds expectations.",
      features: ["Premium Production", "Digital Assets", "Strategic Implementation", "Quality Excellence"],
      gradient: "from-indigo-600 via-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="services" className="py-32 bg-biztow-charcoal relative overflow-hidden">
      {/* Background Effects with Brand Colors */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-biztow-teal rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-biztow-teal rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-6 py-3 bg-biztow-teal/10 border border-biztow-teal/30 rounded-full text-biztow-teal font-semibold mb-6 tracking-wide glow-teal-soft">
            <Sparkles className="w-5 h-5 mr-2" />
            Our Service Pillars
          </div>
          <h2 className="text-5xl font-black text-biztow-white mb-8 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Six Pillars of
            Excellence
          </h2>
          <p className="text-xl text-biztow-light-gray max-w-4xl mx-auto font-light leading-relaxed">
            Comprehensive solutions designed to transform every aspect of your business through cinematic experiences, 
            innovative strategies, and cutting-edge implementation.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card className="h-full bg-biztow-dark-navy/80 backdrop-blur-lg border border-biztow-teal/20 hover:border-biztow-teal/50 transition-all duration-500 cinematic-shadow hover:glow-teal-soft overflow-hidden">
                  {/* Card Image Header */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      style={{
                        filter: 'contrast(1.3) brightness(0.7) saturate(1.2)',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-biztow-dark-navy via-transparent to-transparent"></div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    
                    {/* Pillar Number with Brand Colors */}
                    <div className="absolute top-4 left-4 w-12 h-12 gradient-teal rounded-full flex items-center justify-center font-black text-biztow-white text-lg">
                      {service.id}
                    </div>
                    
                    {/* Icon */}
                    <motion.div 
                      className="absolute bottom-4 right-4 w-16 h-16 bg-biztow-dark-navy/90 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-biztow-teal/30 group-hover:glow-teal-soft transition-all duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <IconComponent className="w-8 h-8 text-biztow-teal" />
                    </motion.div>
                  </div>

                  <CardHeader className="space-y-4 p-6">
                    <CardTitle className="text-xl font-bold text-biztow-white group-hover:text-biztow-teal transition-colors duration-300 tracking-wide">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-biztow-light-gray leading-relaxed font-light">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6 p-6 pt-0">
                    {/* Features List */}
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div 
                          key={featureIndex} 
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                        >
                          <div className="w-2 h-2 gradient-teal rounded-full glow-teal-soft"></div>
                          <span className="text-sm text-biztow-light-gray font-medium tracking-wide">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button 
                      variant="ghost" 
                      className="w-full text-biztow-teal hover:text-biztow-white hover:bg-biztow-teal border border-biztow-teal/30 hover:border-biztow-teal transition-all duration-300 group/btn font-semibold tracking-wide"
                    >
                      Explore Pillar {service.id}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-biztow-dark-navy to-biztow-charcoal rounded-3xl p-12 border border-biztow-teal/20 cinematic-shadow glow-teal-soft">
            <h3 className="text-3xl font-black text-biztow-white mb-6 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ready to Experience
              Transformation?
            </h3>
            <p className="text-biztow-light-gray mb-8 max-w-3xl mx-auto text-lg font-light leading-relaxed">
              Let's create a cinematic journey for your business. Our integrated approach delivers 
              extraordinary results through innovative strategies and flawless execution.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="gradient-teal text-biztow-white font-bold px-8 py-4 text-lg border-glow-teal hover:glow-teal transition-all duration-300 tracking-wide"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Your Free Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-biztow-teal text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white px-8 py-4 text-lg font-semibold transition-all duration-300 tracking-wide"
                onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Success Stories
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}