import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import WhyInfer from './pages/WhyInfer';
import ThoughtLeadership from './pages/ThoughtLeadership';
import InferAnalogy from './pages/InferAnalogy';
import GlobalAgile from './pages/GlobalAgile';
import Recognition from './pages/Recognition';
import Newsroom from './pages/Newsroom';
import Contact from './pages/Contact';

// Services
import SAP from './pages/services/SAP';
import IBIM from './pages/services/IBIM';
import ArtificialIntelligence from './pages/services/ArtificialIntelligence';
import BigData from './pages/services/BigData';

// Industries
import Industries from './pages/Industries';
import CapabilityFramework from './pages/CapabilityFramework';
import PastExperience from './pages/PastExperience';
import EnterpriseRelations from './pages/EnterpriseRelations';
import FinancialReport from './pages/FinancialReport';

// Products
import Products from './pages/Products';
import InferProduct from './pages/products/InferProduct';
import ISecure from './pages/products/ISecure';
import RISQ from './pages/products/RISQ';
import CaseStudies from './pages/CaseStudies';

// Insights
import Insights from './pages/Insights';

// Careers
import Careers from './pages/Careers';
import WhatInferNeeds from './pages/WhatInferNeeds';
import FeaturedJobs from './pages/FeaturedJobs';
import WhitePapers from './pages/WhitePapers';

function App() {
  return (
    <BrowserRouter>
      <div className="App min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Who We Are */}
            <Route path="/about" element={<About />} />
            <Route path="/why-infer" element={<WhyInfer />} />
            <Route path="/thought-leadership" element={<ThoughtLeadership />} />
            <Route path="/infer-analogy" element={<InferAnalogy />} />
            <Route path="/global-agile" element={<GlobalAgile />} />
            <Route path="/recognition" element={<Recognition />} />
            <Route path="/newsroom" element={<Newsroom />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Services */}
            <Route path="/services/sap" element={<SAP />} />
            <Route path="/services/ibim" element={<IBIM />} />
            <Route path="/services/ai" element={<ArtificialIntelligence />} />
            <Route path="/services/big-data" element={<BigData />} />
            
            {/* Industries */}
            <Route path="/industries" element={<Industries />} />
            <Route path="/capability-framework" element={<CapabilityFramework />} />
            <Route path="/past-experience" element={<PastExperience />} />
            <Route path="/enterprise-relations" element={<EnterpriseRelations />} />
            <Route path="/financial-report" element={<FinancialReport />} />
            
            {/* Products */}
            <Route path="/products" element={<Products />} />
            <Route path="/products/infer" element={<InferProduct />} />
            <Route path="/products/isecure" element={<ISecure />} />
            <Route path="/products/risq" element={<RISQ />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            
            {/* Insights */}
            <Route path="/insights" element={<Insights />} />
            
            {/* Careers */}
            <Route path="/careers" element={<Careers />} />
            <Route path="/what-infer-needs" element={<WhatInferNeeds />} />
            <Route path="/featured-jobs" element={<FeaturedJobs />} />
            <Route path="/white-papers" element={<WhitePapers />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
