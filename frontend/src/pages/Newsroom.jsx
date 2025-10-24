import { Newspaper } from 'lucide-react';
import { Card } from '../components/ui/card';

const Newsroom = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            Newsroom
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Latest updates and announcements from InferSol
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-12 text-center">
            <Newspaper className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-semibold mb-4">Coming Soon</h3>
            <p className="text-muted-foreground">Stay tuned for our latest news and updates</p>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Newsroom;
