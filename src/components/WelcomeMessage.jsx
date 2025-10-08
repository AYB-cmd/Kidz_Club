// Modal for child details, stay, and parent
const Modal = ({ child, onClose }) => {
  if (!child) return null;

  const { stay = {}, parent = {} } = child;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br rounded-lg p-6 w-96 relative max-h-[90vh] overflow-y-auto"
      >
        <button
          className="absolute top-2 right-2 text-gray-500"
          onClick={onClose}
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-4">{child.full_name}</h2>

        <section className="mb-4">
          <h3 className="font-semibold">Child Details</h3>
          <p><strong>Age:</strong> {child.age}</p>
          <p><strong>Club:</strong> {child.club}</p>
          <p><strong>Allergies:</strong> {child.allergy || "None"}</p>
          <p><strong>Diet:</strong> {child.diet || "None"}</p>
          <p><strong>Special Needs:</strong> {child.special_need || "None"}</p>
        </section>

        <section className="mb-4">
          <h3 className="font-semibold">Stay Details</h3>
          <p><strong>Room:</strong> {stay.room || "N/A"}</p>
          <p><strong>Check-in:</strong> {stay.check_in || "N/A"}</p>
          <p><strong>Check-out:</strong> {stay.check_out || "N/A"}</p>
        </section>

        <section>
          <h3 className="font-semibold">Parent Details</h3>
          <p><strong>Name:</strong> {parent.name || "N/A"}</p>
          <p><strong>Phone:</strong> {parent.phone || "N/A"}</p>
          <p><strong>Email:</strong> {parent.email || "N/A"}</p>
        </section>
      </motion.div>
    </div>
  );
};import React from 'react';
import { motion } from 'framer-motion';

const WelcomeMessage = () => {
  return (
    <motion.p
      className='text-xl md:text-2xl text-white max-w-2xl mx-auto'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      Hello there! I'm <span className='font-semibold text-purple-300'>Horizons</span>, your AI coding companion.
      I'm here to help you build amazing web application!
    </motion.p>
  );
};

export default WelcomeMessage;