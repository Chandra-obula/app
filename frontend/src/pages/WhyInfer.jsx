import { Link } from 'react-router-dom';
import {
  Target,
  Users,
  Lightbulb,
  TrendingUp,
  CheckCircle,
  Clock,
  Award,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const WhyInfer = () => {
  const philosophy = [
    {
      icon: Users,
      title: 'Cross-functional Teams',
      description: 'Delivering faster ROI through collaborative, integrated teams',
    },
    {
      icon: Award,
      title: 'Proven Methodologies',
      description: 'InferAnalogy™ ensuring efficiency and quality delivery',
    },
    {
      icon: Lightbulb,
      title: 'Logical Approach',
      description: 'Reasoning and intelligence at the core of every solution',
    },
  ];

  const values = [
    'Driven to Continuously Improve',
    'Respect for the Individual',
    'Innovative Solutions',
    'Value Creation',
    'Excellence',
  ];

  const disciplines = [
    { icon: CheckCircle, title: 'Quality at Each Step', description: 'Rigorous quality assurance at every phase' },
    { icon: Award, title: 'Commitment', description: 'Dedicated to client success and satisfaction' },
    { icon: Target, title: 'Attention to Detail', description: 'Precision and thoroughness in execution' },
    { icon: Clock, title: 'On Time & Budget', description: 'Reliable delivery within agreed parameters' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-24">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            Delivering VALUE
          </h1>
          <p className="text-xl max-w-3xl mx-auto mb-6 text-primary-foreground/90 leading-relaxed">
            We identify the best technologies to fit your goals and budget, ensuring those
            technologies continue to work well into the future.
          </p>
          <p className="text-lg max-w-2xl mx-auto text-primary-foreground/80 leading-relaxed">
            Infer strives to provide its partners with cost-effective solutions through innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/services/sap">
              <Button size="lg" className="bg-accent hover:bg-accent-hover">
                Explore Solutions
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
      </section>

      {/* How We Do It */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6 text-foreground">
                How Do We Do It?
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At Infer, software development is treated as a 'system' that begins and ends with
                what matters most to the customer.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Customer-focused system approach
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Customer satisfaction as the central value
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Alignment between analyst effort and system purpose
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Philosophy
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {philosophy.map((item, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">Mission</h3>
              <p className="text-lg text-muted-foreground italic leading-relaxed">
                "To deliver high-quality, cost-effective solutions by transforming our knowledge into
                value for our customers and people."
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-foreground">Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be a leading technology integrator providing comprehensive development and
                consulting services, fostering career growth and organizational excellence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-primary-foreground/20 transition-colors"
              >
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-3" />
                <p className="font-medium text-primary-foreground">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infer Discipline */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Infer Discipline
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence in every aspect of delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {disciplines.map((discipline, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <discipline.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">
                  {discipline.title}
                </h3>
                <p className="text-sm text-muted-foreground">{discipline.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Transform Knowledge Into Value.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Talk to our experts to learn how Infer can accelerate your digital growth.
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
                Contact Infer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyInfer;
