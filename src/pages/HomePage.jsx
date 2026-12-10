import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import FleetSection from '../sections/FleetSection';
import ServicesSection from '../sections/ServicesSection';
import TourPackagesSection from '../sections/TourPackagesSection';
import DestinationsSection from '../sections/DestinationsSection';
import WhyChooseUsSection from '../sections/WhyChooseUsSection';
import BookingProcessSection from '../sections/BookingProcessSection';
import ReviewsSection from '../sections/ReviewsSection';
import FaqSection from '../sections/FaqSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage({ onOpenBooking }) {
  const location = useLocation();

  useEffect(() => {
    document.title =
      'TIRUMALA TIRUPATI CABS | Cab Booking in Tirupati, Tirumala Darshan & Car Rental';

    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection onOpenBooking={onOpenBooking} />
      <AboutSection onOpenBooking={onOpenBooking} />
      <FleetSection onBookVehicle={(vehicleName) => onOpenBooking({ vehicle: vehicleName })} />
      <ServicesSection
        onEnquireService={(destination) => onOpenBooking({ destination })}
      />
      <TourPackagesSection
        onEnquirePackage={(pkgTitle) => onOpenBooking({ destination: pkgTitle })}
      />
      <DestinationsSection
        onSelectDestination={(destName) => onOpenBooking({ destination: destName })}
      />
      <WhyChooseUsSection />
      <BookingProcessSection onOpenBooking={onOpenBooking} />
      <ReviewsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
