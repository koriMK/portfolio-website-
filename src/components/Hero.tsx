import { ArrowDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjM4OTYxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/98 via-blue-950/95 to-slate-950/98"></div>
      </div>

      <div className="text-center z-10 max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-7xl md:text-9xl mb-4">
            <span className="letter-by-letter">
              <span className="letter letter-1">t</span>
              <span className="letter letter-2">i</span>
              <span className="letter letter-3">k</span>
              <span className="letter letter-4">i</span>
              <span className="letter letter-5">.</span>
              <span className="letter letter-6">.</span>
              <span className="letter letter-7">.</span>
            </span>
          </h1>
        </div>
        <p className="text-2xl md:text-3xl text-white mb-6 tracking-wide">
          Digital Solutions & Innovation
        </p>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          We transform businesses through cutting-edge web development, design excellence, and strategic digital solutions
        </p>
        <div className="flex gap-6 justify-center flex-wrap">
          <button
            onClick={() => scrollToSection('services')}
            className="px-10 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all shadow-lg hover:shadow-cyan-500/50"
          >
            Our Services
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-10 py-4 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white rounded-lg transition-all"
          >
            Start a Project
          </button>
        </div>
      </div>
      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10"
      >
        <ArrowDown className="w-8 h-8 text-cyan-400" />
      </button>
    </section>
  );
}