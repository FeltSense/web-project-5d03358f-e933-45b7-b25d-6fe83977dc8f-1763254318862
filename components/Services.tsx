'use client';

import { Package, Users, BarChart3, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Package,
    title: 'Inventory Management',
    description: 'Streamline your stock control with real-time tracking, automated reordering, and comprehensive analytics to optimize your inventory levels.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80',
  },
  {
    icon: Users,
    title: 'Customer Engagement',
    description: 'Build lasting relationships with personalized experiences, loyalty programs, and targeted marketing campaigns that drive repeat business.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    description: 'Make data-driven decisions with powerful insights into sales trends, customer behavior, and performance metrics across all channels.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
  {
    icon: Sparkles,
    title: 'Brand Excellence',
    description: 'Enhance your brand presence with professional merchandising, visual displays, and marketing strategies that captivate your target audience.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive solutions designed to transform every aspect of your retail operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className="bg-blue-600 p-3 rounded-xl">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}