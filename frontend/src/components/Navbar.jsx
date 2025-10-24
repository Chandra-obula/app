import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  ChevronUp,
  Award,
  Brain,
  Globe,
  Users,
  Newspaper,
  Briefcase,
  Building2,
  Layers,
  FileText,
  Shield,
  Cpu,
  BookOpen,
  LineChart,
  Lightbulb,
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuData = [
    {
      label: 'Who We Are',
      href: '/about',
      megaMenu: {
        sections: [
          {
            title: 'Company Identity',
            items: [
              { label: 'About', icon: Building2, href: '/about', description: 'Showcase company overview and values' },
              { label: 'Why Infer', icon: Lightbulb, href: '/why-infer', description: 'Discover what makes Infer unique' },
              { label: 'Thought Leadership', icon: BookOpen, href: '/thought-leadership', description: 'Insights from our leaders' },
            ],
          },
          {
            title: 'Culture & Global Presence',
            items: [
              { label: 'InferAnalogy', icon: Layers, href: '/infer-analogy', description: 'Our unique delivery approach' },
              { label: 'Global Agile', icon: Globe, href: '/global-agile', description: 'Global teams, unified agility' },
              { label: 'Recognition', icon: Award, href: '/recognition', description: 'Awards and accolades' },
            ],
          },
          {
            title: 'Engage With Us',
            items: [
              { label: 'Newsroom', icon: Newspaper, href: '/newsroom', description: 'Latest updates and announcements' },
              { label: 'Contact Us', icon: Phone, href: '/contact', description: 'Connect with our team' },
            ],
          },
        ],
        highlight: {
          title: 'Showcasing our leadership, recognition, and company identity through innovation and value.',
          linkText: 'Explore InferSol →',
          linkHref: '/about',
          bgColor: 'bg-blue-50',
        },
        cta: {
          text: "Learn more about InferSol's vision and leadership",
          linkText: 'Meet Our Team →',
          linkHref: '/thought-leadership',
          bgColor: 'bg-secondary/30',
        },
      },
    },
    {
      label: 'What We Do',
      href: '/services/sap',
      megaMenu: {
        sections: [
          {
            title: 'Services',
            items: [
              { label: 'SAP', icon: Layers, href: '/services/sap', description: 'Next-gen ERP and enterprise solutions' },
              { label: 'IBIM', icon: Cpu, href: '/services/ibim', description: 'Intelligent Business Integration' },
              { label: 'AI', icon: Brain, href: '/services/ai', description: 'Artificial intelligence and automation' },
              { label: 'Big Data', icon: LineChart, href: '/services/big-data', description: 'Data-driven insights and analytics' },
            ],
          },
          {
            title: 'Industries',
            items: [
              { label: 'Public Sector', icon: Building2, href: '/industries', description: 'Government and enterprise solutions' },
              { label: 'Capability Framework', icon: Shield, href: '/capability-framework', description: 'Driving consistent excellence' },
              { label: 'Past Experience', icon: Users, href: '/past-experience', description: 'Industry-proven practices' },
            ],
          },
          {
            title: 'Products & Relations',
            items: [
              { label: 'Products', icon: FileText, href: '/products', description: 'Enterprise solutions suite' },
              { label: 'Enterprise Relations', icon: Users, href: '/enterprise-relations', description: 'Building sustainable partnerships' },
              { label: 'Financial Report', icon: FileText, href: '/financial-report', description: 'Explore our performance' },
              { label: 'Case Studies', icon: BookOpen, href: '/case-studies', description: 'See our client success stories' },
            ],
          },
        ],
        highlight: {
          title: "Highlighting InferSol's innovation in AI, ERP, and Big Data to empower industries worldwide.",
          linkText: 'View Our Solutions →',
          linkHref: '/services/sap',
          bgColor: 'bg-teal-50',
        },
        cta: {
          text: 'See how InferSol delivers across industries',
          linkText: 'Our Services →',
          linkHref: '/services/sap',
          bgColor: 'bg-secondary/30',
        },
      },
    },
    {
      label: 'Our Thinking',
      href: '/insights',
      submenu: [
        { label: 'Insights', icon: Lightbulb, href: '/insights' },
      ],
    },
    {
      label: 'Careers',
      href: '/careers',
      megaMenu: {
        sections: [
          {
            title: 'Opportunities',
            items: [
              { label: 'What Infer Needs', icon: Briefcase, href: '/what-infer-needs', description: 'Current roles and opportunities' },
              { label: 'Featured Jobs', icon: Users, href: '/featured-jobs', description: 'Open positions across teams' },
            ],
          },
          {
            title: 'Knowledge & Culture',
            items: [
              { label: 'White Papers', icon: FileText, href: '/white-papers', description: 'In-depth research and innovation' },
            ],
          },
        ],
        highlight: {
          title: 'Join a company where innovation, culture, and opportunity come together to define the future.',
          linkText: 'Join InferSol →',
          linkHref: '/careers',
          bgColor: 'bg-accent/10',
        },
        cta: {
          text: 'Discover what makes InferSol a great place to work',
          linkText: 'View Careers →',
          linkHref: '/careers',
          bgColor: 'bg-secondary/30',
        },
      },
    },
  ];

  const renderMegaMenu = (item) => {
    if (!item.megaMenu) {
      return (
        <div className="absolute left-0 top-full pt-2 hidden group-hover:block z-50">
          <div className="bg-card shadow-xl rounded-lg p-6 w-56 border border-border">
            <div className="space-y-3">
              {item.submenu?.map((subitem) => (
                <Link
                  key={subitem.label}
                  to={subitem.href}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary font-medium transition-colors"
                >
                  {subitem.icon && <subitem.icon className="w-4 h-4 text-primary" />}
                  {subitem.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      );
    }

    const { sections, highlight, cta } = item.megaMenu;

    return (
      <div className="absolute left-0 top-full pt-2 hidden group-hover:block z-50">
        <div className="bg-card rounded-lg shadow-2xl border border-border p-8 transition-all duration-300">
          <div className="flex gap-12">
            <div className="flex gap-16 flex-1">
              {sections.map((section, idx) => (
                <div key={idx} className="w-56">
                  <h3 className="font-semibold text-foreground mb-6 text-sm uppercase tracking-wide">
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {section.items.map((sub, itemIdx) => (
                      <Link
                        key={itemIdx}
                        to={sub.href}
                        className="flex items-start gap-2 group/item"
                      >
                        {sub.icon && (
                          <sub.icon className="w-4 h-4 text-primary mt-1 group-hover/item:scale-110 transition-transform" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-foreground group-hover/item:text-primary transition-colors">
                            {sub.label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {sub.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="w-64 flex-shrink-0">
              <div className={`${highlight.bgColor} rounded-lg p-6 h-full flex flex-col justify-between`}>
                <div>
                  <p className="text-sm text-foreground leading-relaxed font-medium">
                    {highlight.title}
                  </p>
                </div>
                <Link
                  to={highlight.linkHref}
                  className="text-accent hover:text-accent-hover text-sm font-semibold mt-4 inline-flex items-center gap-1 transition-colors"
                >
                  {highlight.linkText}
                </Link>
              </div>
            </div>
          </div>

          <div className={`${cta.bgColor} rounded-lg p-6 mt-8 text-center`}>
            <p className="text-sm font-semibold text-foreground">
              {cta.text}{' '}
              <Link to={cta.linkHref} className="text-accent hover:text-accent-hover font-bold transition-colors">
                {cta.linkText}
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 bg-background ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">I</span>
            </div>
            <span className="text-lg font-bold text-foreground hidden sm:inline">
              InferSol
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {menuData.map((item) => (
              <div key={item.label} className="group relative flex items-center">
                <Link
                  to={item.href}
                  className="flex items-center gap-1 text-foreground font-semibold hover:text-primary transition-colors duration-300 text-sm uppercase tracking-wide py-2"
                >
                  {item.label}
                  {(item.megaMenu || item.submenu) && (
                    <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-300" />
                  )}
                </Link>
                {(item.megaMenu || item.submenu) && renderMegaMenu(item)}
              </div>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <Link
              to="/contact"
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" />
            </Link>
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-hover text-accent-foreground py-2 px-6 text-sm font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Contact
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border mt-4">
            {menuData.map((item) => (
              <div key={item.label} className="py-3">
                <button
                  className="w-full flex justify-between items-center text-foreground font-semibold text-sm uppercase tracking-wide hover:text-primary"
                  onClick={() =>
                    setActiveDropdown(activeDropdown === item.label ? null : item.label)
                  }
                >
                  {item.label}
                  {activeDropdown === item.label ? (
                    <ChevronUp className="w-4 h-4 transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                  )}
                </button>

                {activeDropdown === item.label && (item.megaMenu || item.submenu) && (
                  <div className="mt-2 pl-4 space-y-3 border-l-2 border-primary py-2">
                    {item.megaMenu
                      ? item.megaMenu.sections.flatMap((section) =>
                          section.items.map((subitem) => (
                            <Link
                              key={subitem.label}
                              to={subitem.href}
                              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary py-1"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {subitem.icon && <subitem.icon className="w-4 h-4 text-primary" />}
                              {subitem.label}
                            </Link>
                          ))
                        )
                      : item.submenu?.map((subitem) => (
                          <Link
                            key={subitem.label}
                            to={subitem.href}
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary py-1"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subitem.icon && <subitem.icon className="w-4 h-4 text-primary" />}
                            {subitem.label}
                          </Link>
                        ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
