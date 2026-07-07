import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProjectCard = ({ title, description, image, tags }) => {
  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className="relative overflow-hidden aspect-video">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-navy-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-accent-blue transition-colors">{title}</h3>
        <p className="text-gray-600 mb-4 flex-grow text-sm leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-md">
              {tag}
            </span>
          ))}
        </div>
        <a href="#" className="inline-flex items-center text-sm font-semibold text-accent-blue hover:text-navy-900 transition-colors mt-auto">
          View Case Study <ArrowRight className="ml-1 h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
