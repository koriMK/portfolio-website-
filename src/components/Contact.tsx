import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="min-h-screen py-20 px-4 flex items-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjM4OTYxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-blue-900/90 to-slate-900/95"></div>
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl mb-6 text-white">
            Let's Work Together
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-8"></div>
        </div>
        <div className="bg-slate-800/80 backdrop-blur-sm p-8 md:p-12 rounded-lg border border-slate-700/50">
          <p className="text-xl text-gray-300 text-center mb-8">
            Ready to transform your digital presence? Get in touch with our team to discuss your project and discover how we can help achieve your goals.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a
              href="mailto:contact@tiki.com"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all shadow-lg"
            >
              <Mail className="w-5 h-5" />
              <span>contact@tiki.com</span>
            </a>
          </div>
          <div className="text-center mb-6">
            <p className="text-gray-400 mb-4">Connect with us</p>
          </div>
          <div className="flex justify-center gap-6">
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center bg-slate-700/80 hover:bg-cyan-600 rounded-lg transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 text-white" />
            </a>
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center bg-slate-700/80 hover:bg-cyan-600 rounded-lg transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-white" />
            </a>
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center bg-slate-700/80 hover:bg-cyan-600 rounded-lg transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}