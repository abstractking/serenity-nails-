import { Navbar } from './components/shared/Navbar';
import { Footer } from './components/shared/Footer';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { About } from './components/sections/About';
import { Gallery } from './components/sections/Gallery';
import { Testimonials } from './components/sections/Testimonials';
import { CTA } from './components/sections/CTA';
import { Contact } from './components/sections/Contact';
import {
  businessInfo,
  navLinks,
  hero,
  services,
  about,
  galleryItems,
  testimonials,
  ctaSection,
  contactSection
} from './data/content';
import './styles/globals.css';

function App() {
  return (
    <>
      <Navbar
        logo={businessInfo.name}
        navLinks={navLinks}
        ctaText="Book Now"
        ctaHref="#contact"
      />

      <Hero
        headline={hero.headline}
        subheadline={hero.subheadline}
        primaryCTA={hero.primaryCTA}
        secondaryCTA={hero.secondaryCTA}
      />

      <Services services={services} />

      <About
        title={about.title}
        content={about.content}
        values={about.values}
      />

      <Gallery items={galleryItems} />

      <Testimonials testimonials={testimonials} />

      <CTA
        headline={ctaSection.headline}
        subheadline={ctaSection.subheadline}
        ctaText={ctaSection.ctaText}
        ctaHref="#contact"
      />

      <Contact
        headline={contactSection.headline}
        subheadline={contactSection.subheadline}
        phone={businessInfo.phone}
        email={businessInfo.email}
        address={businessInfo.address}
        hours={businessInfo.hours}
      />

      <Footer
        businessName={businessInfo.name}
        phone={businessInfo.phone}
        email={businessInfo.email}
        address={businessInfo.address}
      />
    </>
  );
}

export default App;
