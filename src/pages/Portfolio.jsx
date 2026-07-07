import React from 'react';
import ProjectCard from '../components/ProjectCard';

const Portfolio = () => {
  const projects = [
    {
      title: "FinTech Dashboard",
      description: "A comprehensive financial analytics platform with real-time data visualization, portfolio tracking, and secure transaction processing.",
      image: "https://placehold.co/800x600/0A192F/FFFFFF?text=FinTech+Platform",
      tags: ["React", "TypeScript", "AWS", "Redux"]
    },
    {
      title: "E-Commerce Mobile App",
      description: "A cross-platform mobile shopping experience with seamless checkout, AR product previews, and personalized recommendations.",
      image: "https://placehold.co/800x600/00D4FF/0A192F?text=E-Commerce+App",
      tags: ["React Native", "Node.js", "Stripe"]
    },
    {
      title: "HealthCare Portal",
      description: "Secure patient management system compliant with HIPAA regulations, featuring telehealth video capabilities and prescription tracking.",
      image: "https://placehold.co/800x600/233554/FFFFFF?text=HealthCare+Portal",
      tags: ["Next.js", "PostgreSQL", "WebRTC"]
    },
    {
      title: "AI Content Generator",
      description: "SaaS application leveraging OpenAI's API to help marketers generate blog posts, social media copy, and ad creatives instantly.",
      image: "https://placehold.co/800x600/0A192F/00D4FF?text=AI+SaaS",
      tags: ["React", "Python", "OpenAI", "Tailwind"]
    },
    {
      title: "Logistics Dashboard",
      description: "Fleet management software providing real-time GPS tracking, route optimization, and maintenance scheduling.",
      image: "https://placehold.co/800x600/00D4FF/0A192F?text=Logistics+App",
      tags: ["Vue.js", "Google Maps API", "Firebase"]
    },
    {
      title: "Smart Home Controller",
      description: "IoT web interface allowing users to monitor energy usage, control smart devices, and set automated routines.",
      image: "https://placehold.co/800x600/233554/00D4FF?text=IoT+Interface",
      tags: ["React", "MQTT", "Node.js"]
    }
  ];

  return (
    <div className="bg-white pb-20">
      {/* Header */}
      <section className="bg-navy-900 py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl">Our Portfolio</h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto">
            A showcase of our recent projects, highlighting our expertise across various industries and technologies.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
