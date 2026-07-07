import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, MonitorSmartphone, Cloud } from 'lucide-react';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks to deliver fast, secure, and scalable solutions.",
      features: ["React & Next.js", "Full-Stack Solutions", "API Development"]
    },
    {
      icon: MonitorSmartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile experiences that engage users on both iOS and Android platforms.",
      features: ["React Native", "iOS & Android", "UI/UX Excellence"]
    },
    {
      icon: Cloud,
      title: "Cloud Architecture",
      description: "Robust cloud infrastructure setup and migration services ensuring high availability and performance.",
      features: ["AWS & Azure", "Serverless", "DevOps Setup"]
    }
  ];

  const featuredProjects = [
    {
      title: "FinTech Dashboard",
      description: "A comprehensive financial analytics platform with real-time data visualization and secure transaction processing.",
      image: "https://placehold.co/800x600/0A192F/FFFFFF?text=FinTech+Platform",
      tags: ["React", "TypeScript", "AWS"]
    },
    {
      title: "E-Commerce Mobile App",
      description: "A cross-platform mobile shopping experience with seamless checkout and personalized recommendations.",
      image: "https://placehold.co/800x600/00D4FF/0A192F?text=E-Commerce+App",
      tags: ["React Native", "Node.js", "Stripe"]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-navy-900 pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-blue via-navy-900 to-navy-900"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 animate-fade-in-up">
            We Engineer <span className="text-accent-blue">Digital Excellence</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-300 mx-auto mb-10 animate-fade-in-up delay-100">
            TechForge Solutions builds state-of-the-art software, empowering businesses to scale, innovate, and lead in the digital era.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up delay-200">
            <Link to="/contact">
              <Button variant="primary" className="w-full sm:w-auto text-lg">
                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" className="w-full sm:w-auto text-lg">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-accent-blue font-semibold tracking-wide uppercase">What We Do</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Comprehensive Tech Solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ServiceCard key={idx} {...service} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="text-navy-900 font-medium hover:text-accent-blue transition-colors flex items-center justify-center">
              Explore All Services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Snippet */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-base text-accent-blue font-semibold tracking-wide uppercase">Portfolio</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Featured Work
              </p>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center text-navy-900 font-medium hover:text-accent-blue transition-colors">
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={idx} {...project} />
            ))}
          </div>
          <div className="mt-8 md:hidden text-center">
            <Link to="/portfolio" className="text-navy-900 font-medium hover:text-accent-blue transition-colors flex items-center justify-center">
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy-900 py-16 relative overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-navy-800 rounded-l-full opacity-20 transform translate-x-1/3"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="md:flex md:items-center md:justify-between text-center md:text-left">
            <div className="mb-8 md:mb-0">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Ready to transform your business?
              </h2>
              <p className="mt-3 max-w-xl text-lg text-gray-300 mx-auto md:mx-0">
                Let's discuss how our technical expertise can help you achieve your goals.
              </p>
            </div>
            <div>
              <Link to="/contact">
                <Button variant="primary" className="text-lg px-8 py-4 shadow-lg hover:shadow-accent-blue/20">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
