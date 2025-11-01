
import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="glass-effect rounded-xl p-6 group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/30">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-600/30 text-indigo-400 p-3 rounded-lg transition-all duration-300 group-hover:bg-indigo-500 group-hover:text-white group-hover:scale-110">
          {service.icon}
        </div>
        <h3 className="text-xl font-bold text-white">{service.title}</h3>
      </div>
      <p className="mt-4 text-gray-300 leading-relaxed">
        {service.description}
      </p>
    </div>
  );
};

export default ServiceCard;
