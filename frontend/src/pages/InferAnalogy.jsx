import { Link } from 'react-router-dom';
import { Layers, CheckCircle, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const InferAnalogy = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            InferAnalogy™
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            A unique methodology combining PMI principles with Agile Development
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Delivering High-Quality, Cost-Effective Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              InferAnalogy integrates Earned Value Management with eXtreme Programming principles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Layers, title: 'PMI Principles', desc: 'Project management discipline' },
              { icon: TrendingUp, title: 'Agile Methods', desc: 'Flexible, iterative delivery' },
              { icon: CheckCircle, title: 'Value Delivery', desc: 'Measurable outcomes' },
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
            Learn More About InferAnalogy™
          </h2>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent-hover">
              Contact Our Team
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default InferAnalogy;
