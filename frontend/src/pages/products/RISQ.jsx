import { Shield, CheckCircle, FileText } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';

const RISQ = () => {
  const standards = ['NIST SP 800-26', 'ISO 17799 / BS 7799', 'SOX', 'HIPAA'];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            RISQ™
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Streamlined Security Assessment and Reporting System
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Built on Global Security Frameworks
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standards.map((standard, i) => (
              <Card key={i} className="p-6 text-center">
                <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-medium text-foreground">{standard}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Key Benefits
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: CheckCircle, title: 'Efficiency', desc: 'Reduces assessment time by 60%' },
              { icon: Shield, title: 'Security', desc: 'Ensures data integrity' },
              { icon: FileText, title: 'Flexibility', desc: 'Supports any industry' },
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
            Simplify Security Assessments with RISQ™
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

export default RISQ;
