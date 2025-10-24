// Placeholder pages for routing
import { Card } from '../components/ui/card';
import { FileText } from 'lucide-react';

const PlaceholderPage = ({ title, description }) => (
  <div className="min-h-screen">
    <section className="bg-gradient-hero py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            {description}
          </p>
        )}
      </div>
    </section>
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-12 text-center">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-heading text-2xl font-semibold mb-4">Content Coming Soon</h3>
          <p className="text-muted-foreground">This page is under development</p>
        </Card>
      </div>
    </section>
  </div>
);

export const Industries = () => <PlaceholderPage title="Industries" description="Serving diverse sectors with tailored solutions" />;
export const CapabilityFramework = () => <PlaceholderPage title="Capability Framework" />;
export const PastExperience = () => <PlaceholderPage title="Past Experience" />;
export const EnterpriseRelations = () => <PlaceholderPage title="Enterprise Relations" />;
export const FinancialReport = () => <PlaceholderPage title="Financial Report" />;
export const Products = () => <PlaceholderPage title="Our Products" />;
export const CaseStudies = () => <PlaceholderPage title="Case Studies" />;
export const Insights = () => <PlaceholderPage title="Insights" />;
export const Careers = () => <PlaceholderPage title="Careers" description="Join our team of innovators" />;
export const WhatInferNeeds = () => <PlaceholderPage title="What Infer Needs" />;
export const FeaturedJobs = () => <PlaceholderPage title="Featured Jobs" />;
export const WhitePapers = () => <PlaceholderPage title="White Papers" />;
