import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import SubPage from './pages/SubPage';

export default function App() {
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    vehicle: '',
    destination: '',
  });

  const handleOpenBooking = (options = {}) => {
    setBookingModal({
      isOpen: true,
      vehicle: options.vehicle || '',
      destination: options.destination || '',
    });
  };

  const handleCloseBooking = () => {
    setBookingModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
          <Route
            path="/about"
            element={<SubPage pageKey="about" onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/vehicles"
            element={<SubPage pageKey="vehicles" onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/fleet"
            element={<SubPage pageKey="vehicles" onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/services"
            element={<SubPage pageKey="services" onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/tour-packages"
            element={<SubPage pageKey="packages" onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/destinations"
            element={<SubPage pageKey="destinations" onOpenBooking={handleOpenBooking} />}
          />
          <Route
            path="/contact"
            element={<SubPage pageKey="contact" onOpenBooking={handleOpenBooking} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <FloatingActions />

      <BookingModal
        isOpen={bookingModal.isOpen}
        onClose={handleCloseBooking}
        selectedVehicle={bookingModal.vehicle}
        selectedDestination={bookingModal.destination}
      />
    </div>
  );
}
