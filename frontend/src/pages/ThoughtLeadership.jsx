import { Link } from 'react-router-dom';
import { Users, Lightbulb, Target, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const ThoughtLeadership = () => {
  const leaders = [
    {
      name: 'Aruna Balupalli',
      title: 'President & Founder, Chairman of the Board',
      bio: 'Founder of Infer Solutions, Inc. (2002), with a vision to build a world-class IT enterprise focused on value delivery. Holds a master\\'s degree in Computer Science from FTU University, California. Visionary leader driving growth and quality through strong relationships and innovation.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    },
    {
      name: 'Thiru R. Bujala',
      title: 'Founder & CEO',
      bio: 'Brings extensive experience in enterprise software development and strategic leadership, guiding the organization toward sustained growth and technological excellence.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    },
  ];

  const pillars = [
    {
      icon: Target,
      title: 'Depth of Expertise',
      description: 'Professionals with deep knowledge across diverse technologies',
    },
    {
      icon: Users,
      title: 'Diversity of Skills',
      description: 'End-to-end solutions through multidisciplinary teams',
    },
    {
      icon: Award,
      title: 'Delivery Excellence',
      description: 'Innovation and adaptability across all domains',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-24">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
            Thought Leadership
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90 leading-relaxed">
            Dedicated groups responsible for thought leadership drive the organizational impetus to
            innovate.
          </p>
        </div>
      </section>

      {/* Transforming Knowledge */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Transforming Our KNOWLEDGE into VALUE
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Infer's core team is composed of professionals possessing in-depth knowledge across
              diverse technologies. This enables end-to-end solutions, adaptability to client needs,
              and innovation across all domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <pillar.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6 text-foreground">
                Innovation as a Shared Responsibility
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The responsibility of adding milestones to Infer's story lies with each employee.
                Innovation and leadership are part of our consciousness at work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Leadership
            </h2>
            <p className="text-lg text-muted-foreground">
              Guided by visionaries committed to delivering value and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {leaders.map((leader, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-2xl font-bold mb-2 text-foreground">
                    {leader.name}
                  </h3>
                  <p className="text-accent font-medium mb-4">{leader.title}</p>
                  <p className="text-muted-foreground leading-relaxed">{leader.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Lightbulb className="w-16 h-16 text-accent mx-auto mb-8" />
          <blockquote className="text-2xl sm:text-3xl font-heading font-bold text-primary-foreground mb-6 leading-relaxed">
            "Infer's leadership is driven by vision, collaboration, and customer-centric innovation."
          </blockquote>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Join a Culture That Inspires Innovation.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            At Infer, every professional contributes to the journey of transforming knowledge into
            value.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/careers">
              <Button size="lg" className="bg-accent hover:bg-accent-hover">
                Explore Careers
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                Contact Infer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ThoughtLeadership;
