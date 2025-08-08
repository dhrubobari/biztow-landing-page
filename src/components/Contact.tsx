import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  Sparkles
} from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "hello@biztow.com",
      description: "Send us an email anytime"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 6pm"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "123 Business Ave, Suite 100",
      description: "New York, NY 10001"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon-Fri: 8am-6pm EST",
      description: "Emergency support 24/7"
    }
  ];

  const services = [
    "Building Powerful Brands",
    "Creative Content & Animation", 
    "Digital Landscape Mastery",
    "Customer Relationships",
    "Experiential Marketing",
    "Production & Implementation",
    "Complete Business Transformation",
    "Other"
  ];

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-biztow-dark-navy to-biztow-charcoal relative overflow-hidden">
      {/* Background Effects with Brand Gradient */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{
          background: 'linear-gradient(135deg, #FF7A7A 0%, #00a1a1 100%)'
        }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{
          background: 'linear-gradient(135deg, #FF7A7A 0%, #00a1a1 100%)'
        }}></div>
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
          <div className="inline-flex items-center px-6 py-3 bg-biztow-teal/10 border border-biztow-teal/30 rounded-full text-biztow-teal font-semibold mb-6 tracking-wide glow-brand-soft">
            <Sparkles className="w-5 h-5 mr-2" />
            Get in Touch
          </div>
          <h2 className="text-5xl font-black text-biztow-white mb-8 tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Ready to Transform
            Your Business?
          </h2>
          <p className="text-xl text-biztow-light-gray max-w-4xl mx-auto font-light leading-relaxed">
            Let's create a cinematic journey for your business. Contact Biztow for a free consultation 
            and discover how we can tow away your concerns while driving extraordinary growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-2"
          >
            <Card className="cinematic-shadow border border-biztow-teal/20 bg-biztow-dark-navy/80 backdrop-blur-lg glow-brand-soft">
              <CardHeader>
                <CardTitle className="text-3xl font-black text-biztow-white tracking-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Send Us a Message
                </CardTitle>
                <p className="text-biztow-light-gray font-light text-lg">
                  Fill out the form below and we'll get back to you within 24 hours with a cinematic response.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-biztow-light-gray font-semibold tracking-wide">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your full name"
                        required
                        className="bg-biztow-navy-light/50 border-biztow-teal/30 focus:border-biztow-teal text-biztow-white placeholder:text-biztow-light-gray/50 font-medium"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-biztow-light-gray font-semibold tracking-wide">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your.email@company.com"
                        required
                        className="bg-biztow-navy-light/50 border-biztow-teal/30 focus:border-biztow-teal text-biztow-white placeholder:text-biztow-light-gray/50 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="company" className="text-biztow-light-gray font-semibold tracking-wide">Company Name</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="Your company name"
                        className="bg-biztow-navy-light/50 border-biztow-teal/30 focus:border-biztow-teal text-biztow-white placeholder:text-biztow-light-gray/50 font-medium"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="service" className="text-biztow-light-gray font-semibold tracking-wide">Service Interest</Label>
                      <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                        <SelectTrigger className="bg-biztow-navy-light/50 border-biztow-teal/30 focus:border-biztow-teal text-biztow-white">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="bg-biztow-dark-navy border-biztow-teal/30">
                          {services.map((service) => (
                            <SelectItem key={service} value={service} className="text-biztow-light-gray hover:text-biztow-teal">
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-biztow-light-gray font-semibold tracking-wide">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about your project, goals, and how we can create something extraordinary together..."
                      className="min-h-[150px] bg-biztow-navy-light/50 border-biztow-teal/30 focus:border-biztow-teal text-biztow-white placeholder:text-biztow-light-gray/50 resize-none font-medium"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className={`w-full text-lg font-bold tracking-wide py-4 transition-all duration-500 ${
                      isSubmitted 
                        ? 'bg-green-600 hover:bg-green-700 glow-brand-soft border-green-500' 
                        : 'gradient-brand text-biztow-white border-glow-brand hover:glow-brand'
                    } group`}
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="mr-3 w-6 h-6" />
                        Message Sent Successfully!
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>

                  <p className="text-sm text-biztow-light-gray/70 text-center font-light">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <Card className="cinematic-shadow border border-biztow-teal/20 bg-biztow-dark-navy/80 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-black text-biztow-white tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <motion.div 
                      key={index} 
                      className="flex items-start space-x-4 group cursor-pointer"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-14 h-14 gradient-brand rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:glow-brand transition-all duration-300">
                        <IconComponent className="w-7 h-7 text-biztow-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-biztow-white text-lg tracking-wide group-hover:text-biztow-teal transition-colors duration-300">{info.title}</h4>
                        <p className="text-biztow-teal font-semibold">{info.details}</p>
                        <p className="text-sm text-biztow-light-gray font-light">{info.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="cinematic-shadow border border-biztow-teal/20 bg-biztow-dark-navy/80 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-black text-biztow-white tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Follow Our Journey
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-2 border-biztow-teal text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white transition-all duration-300"
                    >
                      {/* <Linkedin className="w-6 h-6" /> */}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-2 border-biztow-teal text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white transition-all duration-300"
                    >
                      {/* <Twitter className="w-6 h-6" /> */}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-2 border-biztow-teal text-biztow-teal hover:bg-biztow-teal hover:text-biztow-white transition-all duration-300"
                    >
                      {/* <Instagram className="w-6 h-6" /> */}
                    </Button>
                  </motion.div>
                </div>
                <p className="text-sm text-biztow-light-gray font-light leading-relaxed">
                  Stay updated with our latest cinematic projects, innovative insights, and business transformation tips.
                </p>
              </CardContent>
            </Card>

            {/* Quick Response Promise */}
            <Card className="gradient-brand text-biztow-white cinematic-shadow glow-brand border-0">
              <CardContent className="p-8 text-center">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Clock className="w-16 h-16 mx-auto mb-4" />
                </motion.div>
                <h4 className="font-black text-xl mb-3 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>Cinematic Response Guarantee</h4>
                <p className="text-sm font-medium opacity-90 leading-relaxed">
                  We respond to all inquiries within 24 hours with the same cinematic attention to detail 
                  we bring to every project. Your business transformation is our priority.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20"
        >
          <Card className="cinematic-shadow border border-biztow-teal/20 bg-biztow-dark-navy/80 backdrop-blur-lg overflow-hidden">
            <div className="h-80 bg-gradient-to-br from-biztow-navy-light to-biztow-dark-navy flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-2xl" style={{
                  background: 'linear-gradient(135deg, #FF7A7A 0%, #00a1a1 100%)'
                }}></div>
                <div className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full blur-2xl" style={{
                  background: 'linear-gradient(135deg, #FF7A7A 0%, #00a1a1 100%)'
                }}></div>
              </div>
              <div className="text-center text-biztow-light-gray relative z-10">
                <MapPin className="w-16 h-16 mx-auto mb-4 text-biztow-teal glow-brand-soft" />
                <p className="font-bold text-xl text-biztow-white tracking-wide">Interactive Cinematic Map</p>
                <p className="text-biztow-light-gray font-light">123 Business Ave, Suite 100, New York, NY 10001</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}