'use client';

import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Store Owner',
    company: 'Boutique Fashion Co.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'RetailPro transformed our business completely. Our inventory management is now seamless, and customer satisfaction has increased by 40%. Best investment we\'ve ever made.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Operations Manager',
    company: 'TechGear Retail',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'The analytics tools provided insights we never had before. We\'ve optimized our stock levels and reduced waste by 35%. Couldn\'t be happier with the results.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    company: 'Urban Home Decor',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    quote: 'Customer engagement has never been easier. The loyalty program features have helped us build a community of repeat customers. Highly recommend!',
    rating: 5,
  },
  {
    name: 'David Thompson',
    role: 'CEO',
    company: 'Premium Sports Outlet',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    quote: 'We\'ve seen a 50% increase in efficiency across all our stores. The support team is exceptional, and the platform is incredibly intuitive to use.',
    rating: 5,
  },
  {
    name: 'Jennifer Lee',
    role: 'Retail Consultant',
    company: 'Fresh Market Group',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    quote: 'As a consultant, I recommend RetailPro to all my clients. The ROI is undeniable, and the features are exactly what modern retailers need to succeed.',
    rating: 5,
  },
  {
    name: 'Robert Williams',
    role: 'Franchise Owner',
    company: 'Coffee & Books Chain',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    quote: 'Managing multiple locations has become effortless. Real-time data across all stores helps us make quick, informed decisions. Game-changer for our franchise.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of successful retailers who trust us to power their business growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl p-8 hover:bg-gray-750 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border border-gray-700"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-blue-600"
                />
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {testimonial.role}
                  </p>
                  <p className="text-sm text-blue-400">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              <Quote className="h-8 w-8 text-blue-600 mb-4" />
              <p className="text-gray-300 leading-relaxed">
                {testimonial.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}