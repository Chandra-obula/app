import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe, Users, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-primary-foreground">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              About InferSol
            </h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              A leading technology integrator providing comprehensive development and consulting services,
              fostering innovation and excellence since 2002.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6 text-foreground">
                Transforming Knowledge Into Value
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in 2002, InferSol has grown into a world-class IT enterprise focused on delivering
                high-quality, cost-effective solutions through innovation and strong client relationships.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our vision is to be a leading technology integrator, providing comprehensive development and
                consulting services while fostering career growth and organizational excellence.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-accent mb-2">20+</div>
                <div className="text-muted-foreground">Years of Excellence</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-accent mb-2">500+</div>
                <div className="text-muted-foreground">Global Clients</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-accent mb-2">1000+</div>
                <div className="text-muted-foreground">Team Members</div>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-accent mb-2">99.9%</div>
                <div className="text-muted-foreground">Success Rate</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Guiding principles that drive our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Respect for the Individual',
                description:
                  'We value every team member and foster an inclusive environment where talent thrives.',
              },
              {
                icon: Award,
                title: 'Driven to Continuously Improve',
                description:
                  'We embrace innovation and constantly seek better ways to deliver value to our clients.',
              },
              {
                icon: Globe,
                title: 'Value Creation',
                description:
                  'We transform knowledge into measurable value for our customers and stakeholders.',
              },
              {
                icon: Building2,
                title: 'Excellence',
                description:
                  'We maintain the highest standards in everything we do, from delivery to client service.',
              },
              {
                icon: ArrowRight,
                title: 'Innovative Solutions',
                description:
                  'We leverage cutting-edge technologies to solve complex business challenges.',
              },
              {
                icon: Award,
                title: 'Commitment',
                description:
                  'We are dedicated to quality at each step, responding on time and within budget.',
              },
            ].map((value, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Join Us in Shaping the Future
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Discover how InferSol can help transform your business through innovation and excellence.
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
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
