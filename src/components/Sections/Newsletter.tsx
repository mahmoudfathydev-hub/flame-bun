import React, { useState } from 'react';
import Button from '../UI/Button';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', { email, agreed });
  };

  return (
    <section className="py-16 bg-red-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join the Flame & Bun Club
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Get secret deals and 20% off your first order! Be the first to know about new menu items and exclusive offers.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-600"
                required
              />
              <Button 
                type="submit"
                variant="primary"
                className="bg-white text-red-600 hover:bg-gray-100 focus:ring-white"
              >
                Sign Up
              </Button>
            </div>

            <div className="flex items-center justify-center text-sm">
              <input
                type="checkbox"
                id="privacy"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 text-red-600 bg-white border-white rounded focus:ring-red-500 focus:ring-2 mr-2"
                required
              />
              <label htmlFor="privacy" className="text-red-100">
                I agree to the{' '}
                <a href="#" className="text-white underline hover:no-underline">
                  Privacy Policy
                </a>
                {' '}and{' '}
                <a href="#" className="text-white underline hover:no-underline">
                  Terms of Service
                </a>
              </label>
            </div>
          </form>

          <div className="mt-8 flex justify-center space-x-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">10K+</div>
              <div className="text-red-100 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-red-100 text-sm">Burger Varieties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">4.9★</div>
              <div className="text-red-100 text-sm">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
