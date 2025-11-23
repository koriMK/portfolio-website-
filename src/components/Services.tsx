import { Code, Smartphone, Globe, ShoppingCart, Search, Palette } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Custom web applications built with modern frameworks like React, Next.js, and TypeScript for optimal performance and scalability.',
    features: ['Custom Web Apps', 'Enterprise Solutions', 'Progressive Web Apps', 'API Development'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android devices.',
    features: ['iOS Development', 'Android Development', 'React Native', 'Flutter Apps'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces designed with user experience at the forefront, from wireframes to high-fidelity prototypes.',
    features: ['User Research', 'Interface Design', 'Prototyping', 'Design Systems'],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'Comprehensive e-commerce platforms with secure payment integration, inventory management, and seamless checkout experiences.',
    features: ['Online Stores', 'Payment Integration', 'Inventory Systems', 'Order Management'],
  },
  {
    icon: Search,
    title: 'Digital Strategy',
    description: 'Data-driven digital strategies to enhance your online presence, improve conversions, and achieve business goals.',
    features: ['SEO Optimization', 'Analytics Setup', 'Growth Strategy', 'Performance Audit'],
  },
  {
    icon: Code,
    title: 'Consulting Services',
    description: 'Expert technical consulting to guide your digital transformation, architecture decisions, and technology stack selection.',
    features: ['Technical Audits', 'Architecture Design', 'Code Reviews', 'Team Training'],
  },
];

export function Services() {
  return (
    <section id="services" className="min-h-screen py-24 px-4 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1505209487757-5114235191e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd29ya3NwYWNlJTIwZGVza3xlbnwxfHx8fDE3NjM4MTM3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-slate-900/95"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl mb-6 text-white">
            Our Services
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-2xl mb-4 text-white">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
