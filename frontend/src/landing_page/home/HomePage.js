import React from 'react';
import Navbar from '../home/Navbar';
import Hero from './Hero';
import Awards from './Awards';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccounts from '../support/OpenAccounts';
import Footer from './Footer';

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccounts />
      <Footer /> 
    </>
  );
}

export default HomePage;
