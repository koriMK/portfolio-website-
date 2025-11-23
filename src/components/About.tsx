import { Code2, Palette, Sparkles, Users, Award, Globe } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="min-h-screen py-24 px-4 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGV4dHVyZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzYzOTEwNjIxfDA&ixlib=rb-4.1.0&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-slate-950/95"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl mb-6 text-white">
            About Tiki
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Leading the future of digital transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 text-gray-300 text-lg">
            <p>
              Tiki is a premier digital solutions company specializing in web development, 
              UI/UX design, and comprehensive digital strategy. Our team of experts brings 
              together years of experience and cutting-edge expertise to deliver exceptional 
              results for businesses of all sizes.
            </p>
            <p>
              We pride ourselves on our commitment to innovation, quality, and client satisfaction. 
              From startups to enterprise-level organizations, we provide tailored solutions that 
              drive growth and create lasting impact in the digital landscape.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-cyan-400/20 text-center">
              <Users className="w-12 h-12 text-cyan-400 mb-3 mx-auto" />
              <h3 className="text-3xl text-white mb-2">50+</h3>
              <p className="text-gray-400">Expert Team Members</p>
            </div>
            <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-blue-400/20 text-center">
              <Award className="w-12 h-12 text-blue-400 mb-3 mx-auto" />
              <h3 className="text-3xl text-white mb-2">200+</h3>
              <p className="text-gray-400">Projects Delivered</p>
            </div>
            <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-teal-400/20 text-center">
              <Globe className="w-12 h-12 text-teal-400 mb-3 mx-auto" />
              <h3 className="text-3xl text-white mb-2">25+</h3>
              <p className="text-gray-400">Countries Served</p>
            </div>
            <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-cyan-400/20 text-center">
              <Sparkles className="w-12 h-12 text-cyan-400 mb-3 mx-auto" />
              <h3 className="text-3xl text-white mb-2">98%</h3>
              <p className="text-gray-400">Client Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg border border-cyan-400/20 text-center hover:border-cyan-400/50 transition-all">
            <Code2 className="w-16 h-16 text-cyan-400 mb-6 mx-auto" />
            <h3 className="text-2xl mb-4 text-white">Development Excellence</h3>
            <p className="text-gray-400">
              Scalable, high-performance solutions built with cutting-edge technologies and industry best practices
            </p>
          </div>
          <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg border border-blue-400/20 text-center hover:border-blue-400/50 transition-all">
            <Palette className="w-16 h-16 text-blue-400 mb-6 mx-auto" />
            <h3 className="text-2xl mb-4 text-white">Design Innovation</h3>
            <p className="text-gray-400">
              User-centered design that combines aesthetics with functionality to create memorable experiences
            </p>
          </div>
          <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg border border-teal-400/20 text-center hover:border-teal-400/50 transition-all">
            <Sparkles className="w-16 h-16 text-teal-400 mb-6 mx-auto" />
            <h3 className="text-2xl mb-4 text-white">Strategic Growth</h3>
            <p className="text-gray-400">
              Data-driven strategies that help businesses scale and achieve their digital objectives
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}