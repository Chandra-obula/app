import { Link } from 'react-router-dom';
import { LineChart, Database, TrendingUp, Cpu, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

const BigData = () => {
  const capabilities = [
    'Big Data Consulting',
    'Data Engineering',
    'Data Warehousing',
    'ETL System Design',
    'Data Lake Implementation',
    'Real-time Processing',
    'Business Analytics',
    'Data Strategy & Roadmaps',
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-primary-foreground">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Big Data Solutions
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              Transform your enterprise data into actionable intelligence
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Comprehensive Big Data Capabilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From consulting to implementation, we help you leverage Big Data technologies
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => (
              <Card key={i} className="p-6 hover:shadow-lg transition-shadow">
                <Database className="w-8 h-8 text-primary mb-3" />
                <p className="font-medium text-foreground">{cap}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
                Why Choose Infer for Big Data?
              </h2>
              <ul className="space-y-4">
                {[
                  'End-to-End Data Expertise',
                  'Scalable Architecture Design',
                  'Industry-Specific Customization',
                  'Proven Delivery Excellence',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <TrendingUp className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                alt="Big Data Analytics"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-6">
            Unlock the Power of Your Data
          </h2>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent-hover group">
              Talk to Our Data Experts
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BigData;
