import { Shield, Lock, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';

const ISecure = () => {
  const licensingModels = [
    'Free License',
    'Pay-per-view',
    'Periodical Subscription',
    'Group License',
    'Trial License',
    'Premium License',
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            iSecure™
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Authentication & Access Management Solution
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Licensing Models Supported
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {licensingModels.map((model, i) => (
              <Card key={i} className="p-6 flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="font-medium text-foreground">{model}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Key Features
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Multi-layer Security', desc: 'Enterprise-grade protection' },
              { icon: Lock, title: 'Flexible Access', desc: 'Multiple authentication methods' },
              { icon: CheckCircle, title: 'Easy Integration', desc: 'Seamless deployment' },
            ].map((item, i) => (
              <Card key={i} className="p-8 text-center">
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-6">
            Protect Your Content with iSecure™
          </h2>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent-hover">
              Request Demo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ISecure;
