import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  Globe,
  Award,
  Zap,
  Shield,
  Cpu,
  LineChart,
  Building2,
  Layers,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const heroSlides = [
    {
      title: 'Transforming Knowledge Into Value',
      subtitle: 'Leading technology integrator providing comprehensive development and consulting services',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop',
    },
    {
      title: 'Innovation Through Excellence',
      subtitle: 'Delivering cost-effective solutions through proven methodologies and global expertise',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=600&fit=crop',
    },
    {
      title: 'Global Agile Delivery',
      subtitle: 'Empowering enterprises with 24/7 global development capabilities',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=600&fit=crop',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const services = [
    {
      icon: Layers,
      title: 'SAP Solutions',
      description: 'Next-generation ERP and enterprise solutions for digital transformation',
      link: '/services/sap',
      gradient: 'from-primary to-teal',
    },
    {
      icon: Cpu,
      title: 'IBIM Integration',
      description: 'Intelligent Business Integration for modern enterprises',
      link: '/services/ibim',
      gradient: 'from-teal to-primary',
    },
    {
      icon: Zap,
      title: 'AI & Machine Learning',
      description: 'Artificial intelligence and automation solutions for business optimization',
      link: '/services/ai',
      gradient: 'from-accent to-primary',
    },
    {
      icon: LineChart,
      title: 'Big Data Analytics',
      description: 'Transform enterprise data into actionable intelligence',
      link: '/services/big-data',
      gradient: 'from-primary to-accent',
    },
  ];

  const features = [
    {
      title: 'Public Sector Excellence',
      description:
        'SBA 8(a) Certified and GSA STARS III approved, delivering secure, compliant solutions for federal agencies.',
      icon: Building2,
      stats: '15+ Years',
    },
    {
      title: 'Enterprise Solutions',
      description:
        'Comprehensive technology integration across SAP, IBM, AI, and Cloud platforms for Fortune 500 companies.',
      icon: Globe,
      stats: '500+ Clients',
    },
  ];

  const stats = [
    { label: 'Years of Excellence', value: '20+', icon: Award },
    { label: 'Global Clients', value: '500+', icon: Globe },
    { label: 'Success Rate', value: '99.9%', icon: TrendingUp },
    { label: 'Team Members', value: '1000+', icon: Users },
  ];

  const products = [
    {
      name: 'InfER',
      description: 'Intelligent Knowledge Management System',
      icon: Cpu,
    },
    {
      name: 'iSecure',
      description: 'Authentication & Access Management',
      icon: Shield,
    },
    {
      name: 'RISQ',
      description: 'Security Assessment & Reporting',
      icon: CheckCircle,
    },
  ];

  const certifications = [
    'SBA 8(a) Certified',
    'GSA STARS III',
    'CMMI Level 3',
    'ISO 27001',
    'EDWOSB Certified',
    'SOC 2 Compliant',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-primary/80" />
            </div>
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-3xl text-primary-foreground animate-fade-in">
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-lg sm:text-xl mb-8 text-primary-foreground/90 leading-relaxed">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/services/sap">
                    <Button size="lg" variant="default" className="bg-accent hover:bg-accent-hover group">
                      Explore Solutions
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                    >
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeSlide
                  ? 'bg-accent w-8'
                  : 'bg-primary-foreground/50 hover:bg-primary-foreground/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link key={index} to={service.link}>
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border group">
                  <div
                    className={`w-14 h-14 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <service.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="mt-4 flex items-center text-primary font-medium group-hover:text-accent transition-colors">
                    Learn More
                    <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8 lg:order-first'
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-accent">{feature.stats}</div>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="w-10 h-10 text-accent" />
                </div>
                <div className="text-4xl font-bold text-primary-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Innovative solutions designed to accelerate your digital transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card
                key={index}
                className="p-8 text-center hover:shadow-xl transition-all duration-300 border-border group hover:border-primary"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <product.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
                  {product.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Certifications & Recognition
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  <span className="font-medium text-foreground">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Transform Your Business with InferSol
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Partner with us to deliver innovative, cost-effective solutions that drive measurable results
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services/sap">
              <Button size="lg" className="bg-accent hover:bg-accent-hover">
                Explore Our Services
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
