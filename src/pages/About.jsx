import React from 'react';

const About = () => {
  const team = [
    {
      name: "Sarah Jenkins",
      role: "CEO & Founder",
      image: "https://placehold.co/400x400/0A192F/FFFFFF?text=SJ"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://placehold.co/400x400/00D4FF/0A192F?text=MC"
    },
    {
      name: "Elena Rodriguez",
      role: "Lead Designer",
      image: "https://placehold.co/400x400/233554/FFFFFF?text=ER"
    },
    {
      name: "David Smith",
      role: "Senior Architect",
      image: "https://placehold.co/400x400/0A192F/00D4FF?text=DS"
    }
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-navy-900 py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl">About TechForge</h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto">
            We are a team of passionate technologists dedicated to crafting exceptional digital experiences.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0">
              <h2 className="text-3xl font-extrabold text-navy-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2020, TechForge Solutions began with a simple mission: to bridge the gap between complex business challenges and elegant technical solutions. We recognized that many organizations struggled to find reliable partners capable of delivering both high-quality code and strategic business value.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we've grown into a full-service software development agency, partnering with startups and enterprises alike. Our agile approach, combined with deep technical expertise, ensures we don't just build software — we build the right software.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-accent-blue rounded-2xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <img 
                src="https://placehold.co/800x600/233554/FFFFFF?text=Office+Culture" 
                alt="TechForge Office" 
                className="relative rounded-2xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-navy-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower organizations through innovative software solutions that drive growth, enhance operational efficiency, and deliver exceptional user experiences. We strive to be the catalyst for our clients' digital transformation.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-navy-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be universally recognized as the premier technology partner for forward-thinking companies, setting the industry standard for engineering excellence, design innovation, and client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-navy-900">Meet the Leadership</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              The experienced minds guiding our vision and ensuring technical excellence across every project.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="group text-center">
                <div className="relative mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-white group-hover:border-accent-blue transition-colors duration-300">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-navy-900">{member.name}</h3>
                <p className="text-accent-blue font-medium mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
