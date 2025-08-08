import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ExternalLink, ArrowRight, Award } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Branding', 'Digital', 'Marketing', 'Production'];

  const projects = [
    {
      id: 1,
      title: "TechStart Cinematic Brand Identity",
      category: "Branding",
      description: "Complete brand transformation with cinematic visual storytelling, dramatic guidelines, and immersive identity system for a cutting-edge tech startup.",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Cinematic Design", "Brand Guidelines", "Visual Identity", "Motion Graphics"],
      result: "300% increase in brand recognition",
      featured: true
    },
    {
      id: 2,
      title: "EcoFlow Digital Revolution",
      category: "Digital",
      description: "Comprehensive digital transformation including cinematic website design, precision SEO, and high-impact campaigns for environmental innovation.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Cinematic Web Design", "SEO Mastery", "Digital Campaigns", "Analytics"],
      result: "150% increase in conversions",
      featured: false
    },
    {
      id: 3,
      title: "RetailMax Immersive Experience",
      category: "Marketing",
      description: "Dramatic pop-up experience with cinematic displays, interactive demonstrations, and immersive customer engagement activities.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Experiential Design", "Interactive Displays", "Immersive Experience", "Event Production"],
      result: "2,000+ visitors in 3 days",
      featured: true
    },
    {
      id: 4,
      title: "FoodCorp Motion Masterpiece",
      category: "Production",
      description: "Award-winning animated campaign with cinematic motion graphics and dramatic storytelling for product launch across digital platforms.",
      image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Cinematic Animation", "Motion Graphics", "Video Production", "Storytelling"],
      result: "1M+ video views",
      featured: false
    },
    {
      id: 5,
      title: "HealthPlus Customer Portal Revolution",
      category: "Digital",
      description: "Cutting-edge patient portal with cinematic UX, innovative loyalty integration, and community-building features that transform healthcare.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["UX Innovation", "CRM Integration", "Community Platform", "Healthcare Tech"],
      result: "95% user satisfaction rate",
      featured: false
    },
    {
      id: 6,
      title: "LuxuryBrand Premium Campaign",
      category: "Production",
      description: "High-end cinematic production for luxury brand including premium materials, dramatic packaging, and award-winning marketing collateral.",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Premium Production", "Luxury Packaging", "Print Excellence", "Award-Winning"],
      result: "International design recognition",
      featured: true
    }
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-32 bg-biztow-charcoal relative overflow-hidden">
      {/* Background Effects with Brand Colors */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-biztow-teal rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-biztow-teal rounded-full blur-3xl"></div>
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
            <Award className="w-5 h-5 mr-2" />
            Our Portfolio
          </div>
          <h2 className="text-5xl font-black text-biztow-white mb-8 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Cinematic Success Stories
          </h2>
          <p className="text-xl text-biztow-light-gray max-w-4xl mx-auto font-light leading-relaxed">
            Explore our portfolio of transformative projects across branding, digital innovation, 
            experiential marketing, and premium production. Each showcases our commitment to cinematic excellence.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`${
                selectedCategory === category
                  ? 'gradient-teal text-biztow-white border-glow-teal glow-teal-soft'
                  : 'border-2 border-biztow-teal text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white'
              } transition-all duration-300 font-semibold tracking-wide px-6 py-2`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              layout
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className={`overflow-hidden cinematic-shadow transition-all duration-500 h-full bg-biztow-dark-navy/80 backdrop-blur-lg border ${
                project.featured 
                  ? 'border-biztow-teal/50 glow-teal-soft' 
                  : 'border-biztow-teal/20 hover:border-biztow-teal/40'
              } hover:glow-teal-soft`}>
                <div className="relative overflow-hidden">
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-10 gradient-teal px-3 py-1 rounded-full text-xs font-bold text-biztow-white tracking-wide glow-teal-soft">
                      FEATURED
                    </div>
                  )}
                  
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                  >
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover"
                      style={{
                        filter: 'contrast(1.3) brightness(0.8) saturate(1.2)',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-biztow-charcoal/80 via-transparent to-transparent"></div>
                    <div className="absolute inset-0 bg-biztow-teal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </motion.div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-biztow-dark-navy/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <Button 
                        size="sm" 
                        className="gradient-teal text-biztow-white hover:glow-teal w-full group/btn font-semibold tracking-wide"
                      >
                        View Project
                        <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant="secondary" 
                        className="bg-biztow-teal/10 text-biztow-teal border-biztow-teal/30 font-semibold tracking-wide"
                      >
                        {project.category}
                      </Badge>
                      <div className="text-sm font-bold text-biztow-teal">
                        {project.result}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-biztow-white group-hover:text-biztow-teal transition-colors duration-300 tracking-wide">
                      {project.title}
                    </h3>
                    <p className="text-biztow-light-gray text-sm leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-biztow-navy-light/50 text-biztow-light-gray text-xs rounded-lg font-medium tracking-wide border border-biztow-teal/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="bg-gradient-to-r from-biztow-dark-navy to-biztow-charcoal rounded-3xl p-12 border border-biztow-teal/20 cinematic-shadow glow-teal-soft mb-16"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-black text-biztow-teal  mb-2">500+</div>
              <div className="text-biztow-light-gray font-semibold tracking-wide">Projects Completed</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-black text-biztow-teal mb-2">98%</div>
              <div className="text-biztow-light-gray font-semibold tracking-wide">Client Satisfaction</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-black text-biztow-teal mb-2">15+</div>
              <div className="text-biztow-light-gray font-semibold tracking-wide">Years Experience</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-black text-biztow-teal mb-2">24/7</div>
              <div className="text-biztow-light-gray font-semibold tracking-wide">Support Available</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-biztow-dark-navy/80 backdrop-blur-lg rounded-3xl p-12 border border-biztow-teal/20 cinematic-shadow glow-teal-soft">
            <h3 className="text-3xl font-black text-biztow-white mb-6 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ready to Create Your Success Story?
            </h3>
            <p className="text-biztow-light-gray mb-8 max-w-3xl mx-auto text-lg font-light leading-relaxed">
              Join our portfolio of successful transformations. Let's discuss how we can create extraordinary results 
              with our integrated cinematic solutions and award-winning approach.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg" 
                className="gradient-teal text-biztow-white font-bold px-10 py-4 text-lg border-glow-teal hover:glow-teal transition-all duration-300 tracking-wide group"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Your Project
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-biztow-teal text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white px-10 py-4 text-lg font-semibold transition-all duration-300 tracking-wide"
              >
                Download Case Studies
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}