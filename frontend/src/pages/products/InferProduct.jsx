import { Cpu, Shield, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';

const InferProduct = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            InfER
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Accelerate research through intelligent knowledge management
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Cpu, title: 'Unified Platform', desc: 'Centralized knowledge management' },
              { icon: Shield, title: 'Secure', desc: 'Enterprise-grade security' },
              { icon: CheckCircle, title: 'Automated', desc: 'Intelligent workflows' },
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
            Experience InfER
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

export default InferProduct;
