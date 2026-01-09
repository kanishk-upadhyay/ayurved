import React from 'react';

// Components
import Layout from './components/Layout';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Pricing from './components/Pricing';
import CustomCursor from './components/CustomCursor';
import HowItWorks from './components/HowItWorks';
import Satisfaction from './components/Satisfaction';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';

/**
 * Main App Component
 * 
 * Orchestrates the application structure using the Layout component.
 * Renders all landing page sections in a vertical scroll flow.
 * 
 * @component
 * @returns {JSX.Element} The rendered application
 */
const App = () => {
  return (
    <>
      <CustomCursor />
      <Layout>
        <Hero />
        <Features />
        <HowItWorks />
        <Satisfaction />
        <Pricing />
        <Testimonials />
        <About />
        <CTA />
      </Layout>
    </>
  );
};

export default App;
