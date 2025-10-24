import { Link } from 'react-router-dom';
import { Brain, Zap, TrendingUp, MessageSquare, Eye, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

const ArtificialIntelligence = () => {
  const capabilities = [
    'Statistical Modeling',
    'Classification & Regression',
    'Clustering & Anomaly Detection',
    'Computer Vision',
    'NLP & Speech Recognition',
    'Chatbots & Conversational AI',
    'Recommendation Systems',
    'Predictive Analytics',
  ];

  const useCases = [
    'Fraud Detection',
    'Dynamic Pricing',
    'Preventive Maintenance',
    'Customer Segmentation',
    'Lead Prioritization',
    'Image Analysis',
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-primary-foreground">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              AI & Machine Learning Solutions
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              Driving intelligent innovation through data and algorithms
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              Comprehensive ML Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => (
              <Card key={i} className="p-6 hover:shadow-lg transition-shadow">
                <Brain className="w-8 h-8 text-primary mb-3" />
                <p className="font-medium text-foreground">{cap}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold mb-6 text-foreground">
              AI Use Cases We've Implemented
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, i) => (
              <Card key={i} className="p-6 flex items-center gap-3 hover:shadow-lg transition-shadow">
                <Zap className="w-6 h-6 text-accent flex-shrink-0" />
                <span className="font-medium text-foreground">{useCase}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-6">
            Empower Your Enterprise with AI
          </h2>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent-hover group">
              Request Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ArtificialIntelligence;
