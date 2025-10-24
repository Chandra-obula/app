import { Link } from 'react-router-dom';
import { Globe, Clock, TrendingUp, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const GlobalAgile = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            Global Agile
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Dedicated global teams driving innovation through unified agility
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: '24/7 Delivery', desc: 'Continuous global development' },
              { icon: Clock, title: 'Fast Releases', desc: 'Agile sprint methodology' },
              { icon: Users, title: 'Unified Teams', desc: 'Seamless collaboration' },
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
    </div>
  );
};

export default GlobalAgile;
