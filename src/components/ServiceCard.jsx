import React from 'react';

const ServiceCard = ({ icon: Icon, title, description, features }) => {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
      <div className="h-14 w-14 rounded-lg bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-accent-blue group-hover:text-white text-accent-blue transition-colors duration-300">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-xl font-bold text-navy-900 mb-4">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{description}</p>
      
      <ul className="space-y-2 mt-auto">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start text-sm text-gray-700">
            <span className="text-accent-blue mr-2 text-lg leading-none">•</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceCard;
