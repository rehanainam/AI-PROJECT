import React from 'react';
import { Code, MonitorSmartphone, Cloud, Palette, BrainCircuit, ArrowRight } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Services = () => {
  const allServices = [
    {
      icon: Code,
      title: "Web Development",
      description: "We build highly responsive, secure, and scalable web applications tailored to your specific business requirements. Using modern frameworks like React, Next.js, and Node.js, we ensure your application performs flawlessly.",
      features: ["Custom Web Applications", "E-commerce Platforms", "CMS Development", "API Design & Integration"]
    },
    {
      icon: MonitorSmartphone,
      title: "Mobile App Development",
      description: "Reach your users wherever they are with our custom mobile solutions. We specialize in both native (iOS/Android) and cross-platform development to provide the best ROI for your mobile strategy.",
      features: ["React Native Development", "iOS & Android Native", "Mobile UI/UX Design", "App Store Optimization"]
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Future-proof your infrastructure with our cloud services. Whether migrating legacy systems or building cloud-native apps from scratch, we ensure scalability, security, and cost-efficiency.",
      features: ["AWS & Azure Migration", "Serverless Architecture", "DevOps & CI/CD", "Database Optimization"]
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Great software needs great design. Our design team focuses on creating intuitive, user-centric interfaces that not only look beautiful but also drive engagement and conversion.",
      features: ["User Research & Testing", "Wireframing & Prototyping", "Design Systems", "Interactive Animations"]
    },
    {
      icon: BrainCircuit,
      title: "AI Integration",
      description: "Stay ahead of the curve by integrating artificial intelligence into your products. We help automate processes and uncover insights using cutting-edge machine learning technologies.",
      features: ["LLM Integration (OpenAI, etc.)", "Predictive Analytics", "Process Automation", "Custom ML Models"]
    }
  ];

  return (
    <div className="bg-gray-50 pb-20">
      {/* Header */}
      <section className="bg-navy-900 py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl">Our Services</h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto">
            End-to-end technical solutions designed to help your business scale and succeed.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service, idx) => (
            <div key={idx} className={idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}>
               <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 text-center">
        <h2 className="text-3xl font-bold text-navy-900 mb-6">Not sure what you need?</h2>
        <p className="text-lg text-gray-600 mb-8">
          Our technical consultants are ready to discuss your business challenges and help you map out the perfect digital strategy.
        </p>
        <Link to="/contact">
          <Button variant="primary" className="text-lg px-8 py-4">
            Schedule a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>
    </div>
  );
};

export default Services;
