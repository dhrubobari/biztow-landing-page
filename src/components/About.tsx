import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Target, Users, Lightbulb, Award, ArrowRight, Sparkles } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Cinematic Solutions",
      description: "Every business deserves a dramatic transformation. We craft visually stunning, personalized strategies that align with your vision."
    },
    {
      icon: Users,
      title: "Dedicated Partnership",
      description: "We're not just service providers – we're your committed creative partners in achieving extraordinary business growth."
    },
    {
      icon: Lightbulb,
      title: "Innovation Excellence",
      description: "Staying ahead with cutting-edge technologies and creative approaches to deliver game-changing solutions for your business."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "With 500+ successful transformations and 98% client satisfaction, our cinematic approach speaks for our commitment to excellence."
    }
  ];

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Visionary",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "15+ years orchestrating business transformations",
      specialty: "Strategic Vision"
    },
    {
      name: "Michael Chen",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Award-winning cinematic brand architect",
      specialty: "Visual Storytelling"
    },
    {
      name: "Emily Rodriguez",
      role: "Digital Innovation Lead",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Digital transformation specialist",
      specialty: "Technology Strategy"
    },
    {
      name: "David Kim",
      role: "Experience Designer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Experiential marketing innovator",
      specialty: "Immersive Experiences"
    }
  ];

  return (
    <section id="about" className="py-32 bg-gradient-to-b from-biztow-charcoal to-biztow-dark-navy relative overflow-hidden">
      {/* Background Effects with Brand Colors */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-biztow-teal rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-biztow-teal rounded-full blur-3xl"></div>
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
            About Biztow
          </div>
          <h2 className="text-5xl font-black text-biztow-white mb-8 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Your Dedicated Partner in
            Business Excellence
          </h2>
          <p className="text-xl text-biztow-light-gray max-w-4xl mx-auto font-light leading-relaxed">
            At Biztow, we don't just provide services – we "tow away" your business concerns through cinematic experiences, 
            clearing the path for extraordinary growth and sustainable success.
          </p>
        </motion.div>

        {/* Mission & Story */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <h3 className="text-4xl font-black text-biztow-white tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Mission: Cinematic Business Transformation
            </h3>
            <p className="text-biztow-light-gray leading-relaxed text-lg font-light">
              Founded on the principle that every business deserves a trusted creative partner, Biztow specializes in 
              removing obstacles through innovative, cinematic approaches. Like a reliable force that clears the road ahead, 
              we eliminate barriers and create dramatic pathways to success.
            </p>
            <p className="text-biztow-light-gray leading-relaxed text-lg font-light">
              Our integrated methodology combines six essential pillars of business excellence, ensuring that 
              every aspect of your company works in perfect harmony to drive sustainable, extraordinary growth.
            </p>
            <div className="space-y-6">
              <motion.div 
                className="flex items-start space-x-4"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-8 h-8 gradient-teal rounded-full flex-shrink-0 mt-1 glow-teal-soft"></div>
                <div>
                  <h4 className="font-bold text-biztow-white text-lg tracking-wide">Integrated Cinematic Solutions</h4>
                  <p className="text-biztow-light-gray font-light">All services work in perfect harmony for maximum dramatic impact</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start space-x-4"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-8 h-8 gradient-teal rounded-full flex-shrink-0 mt-1 glow-teal-soft"></div>
                <div>
                  <h4 className="font-bold text-biztow-white text-lg tracking-wide">Extraordinary Growth</h4>
                  <p className="text-biztow-light-gray font-light">Long-term strategies that build lasting, transformative success</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start space-x-4"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-8 h-8 gradient-teal rounded-full flex-shrink-0 mt-1 glow-teal-soft"></div>
                <div>
                  <h4 className="font-bold text-biztow-white text-lg tracking-wide">Trusted Creative Partnership</h4>
                  <p className="text-biztow-light-gray font-light">We're invested in your cinematic journey every step of the way</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative overflow-hidden rounded-3xl cinematic-shadow"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                alt="Cinematic business strategy and planning"
                className="w-full h-[600px] object-cover"
                style={{
                  filter: 'contrast(1.3) brightness(0.7) saturate(1.1)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-biztow-charcoal/60 via-transparent to-transparent"></div>
            </motion.div>
            <motion.div 
              className="absolute -bottom-8 -right-8 bg-biztow-dark-navy/90 backdrop-blur-lg p-8 rounded-2xl border border-biztow-teal/30 glow-teal-soft"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="text-center">
                <div className="text-4xl font-black text-biztow-teal text-glow-teal">15+</div>
                <div className="text-biztow-light-gray font-semibold tracking-wide">Years of Excellence</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Values with Brand Colors */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-black text-biztow-white mb-6 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Core
               Values
            </h3>
            <p className="text-biztow-light-gray max-w-3xl mx-auto text-lg font-light leading-relaxed">
              These principles guide our cinematic approach and ensure we deliver extraordinary results for every client.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <Card className="h-full text-center p-8 bg-biztow-dark-navy/80 backdrop-blur-lg border border-biztow-teal/20 hover:border-biztow-teal/50 cinematic-shadow hover:glow-teal-soft transition-all duration-500 group">
                    <CardContent className="space-y-6">
                      <motion.div 
                        className="w-20 h-20 gradient-teal rounded-full flex items-center justify-center mx-auto group-hover:glow-teal transition-all duration-300"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <IconComponent className="w-10 h-10 text-biztow-white" />
                      </motion.div>
                      <h4 className="text-xl font-bold text-biztow-white group-hover:text-biztow-teal transition-colors duration-300 tracking-wide">
                        {value.title}
                      </h4>
                      <p className="text-biztow-light-gray text-sm leading-relaxed font-light">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-black text-biztow-white mb-6 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Meet Our
              Visionary Team
            </h3>
            <p className="text-biztow-light-gray max-w-3xl mx-auto text-lg font-light leading-relaxed">
              Our diverse team of creative professionals brings together decades of experience in cinematic storytelling, 
              strategic innovation, and transformative business solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Card className="text-center p-8 bg-biztow-dark-navy/80 backdrop-blur-lg border border-biztow-teal/20 hover:border-biztow-teal/50 cinematic-shadow hover:glow-teal-soft transition-all duration-500 group h-full">
                  <CardContent className="space-y-6">
                    <div className="relative">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="relative overflow-hidden rounded-full"
                      >
                        <ImageWithFallback
                          src={member.image}
                          alt={member.name}
                          className="w-32 h-32 rounded-full mx-auto object-cover"
                          style={{
                            filter: 'contrast(1.2) brightness(0.9) saturate(1.1)',
                          }}
                        />
                        <div className="absolute inset-0 w-32 h-32 rounded-full bg-gradient-to-t from-biztow-teal/20 to-transparent mx-auto group-hover:from-biztow-teal/40 transition-all duration-300"></div>
                      </motion.div>
                    </div>
                    <div>
                      <h4 className="font-bold text-biztow-white text-lg tracking-wide">{member.name}</h4>
                      <p className="text-biztow-teal font-semibold">{member.role}</p>
                      <p className="text-sm text-biztow-light-gray mt-2 font-light">{member.bio}</p>
                      <div className="mt-3 px-3 py-1 bg-biztow-teal/10 border border-biztow-teal/30 rounded-full text-xs text-biztow-teal font-medium tracking-wide">
                        {member.specialty}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="bg-biztow-dark-navy/80 backdrop-blur-lg rounded-3xl p-12 border border-biztow-teal/20 cinematic-shadow glow-teal-soft">
              <h4 className="text-3xl font-black text-biztow-white mb-6 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Ready to Partner with
                Biztow?
              </h4>
              <p className="text-biztow-light-gray mb-8 max-w-3xl mx-auto text-lg font-light leading-relaxed">
                Join the hundreds of businesses that have experienced dramatic transformation with our cinematic solutions. 
                Let's discuss how we can tow away your business concerns and accelerate extraordinary growth.
              </p>
              <Button 
                size="lg"
                className="gradient-teal text-biztow-white font-bold px-10 py-4 text-lg border-glow-teal hover:glow-teal transition-all duration-300 tracking-wide group"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Your Transformation
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}