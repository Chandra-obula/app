import { Link } from 'react-router-dom';
import { Cpu, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

const IBIM = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-primary-foreground">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              IBIM™
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              Intelligent Business Integration Methodology
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Building the Intelligent Enterprise
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              IBIM combines IBM technologies with intelligent integration patterns for modern business transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Cpu, title: 'Cognitive Integration', desc: 'AI-powered business processes' },
              { icon: TrendingUp, title: 'Hybrid Cloud', desc: 'Seamless cloud integration' },
              { icon: CheckCircle, title: 'Enterprise Scale', desc: 'Built for global operations' },
            ].map((item, i) => (
              <Card key={i} className="p-8 text-center hover:shadow-lg transition-shadow">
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
            Transform with IBIM™
          </h2>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent-hover group">
              Learn More
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default IBIM;
