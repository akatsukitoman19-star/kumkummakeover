import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HomeService } from './components/HomeService';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SERVICES } from './data/siteContent';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const scrollToBooking = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F8F2E6]">
      <Navbar onBookClick={() => scrollToBooking()} />
      <main>
        <Hero onBookClick={() => scrollToBooking()} />
        <About />
        <Services onBookService={(title) => scrollToBooking(title)} />
        <Portfolio onBookService={(title) => scrollToBooking(title)} />
        <WhyChooseUs />
        <HomeService />
        <Contact selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
