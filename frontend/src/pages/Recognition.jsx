import { Award } from 'lucide-react';
import { Card } from '../components/ui/card';

const Recognition = () => {
  const awards = [
    'SBA 8(a) Certified',
    'GSA STARS III',
    'CMMI Level 3',
    'ISO 27001 Certified',
    'EDWOSB Certified',
    'SOC 2 Compliant',
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            Recognition & Awards
          </h1>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awards.map((award, i) => (
              <Card key={i} className="p-8 text-center">
                <Award className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold">{award}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recognition;
