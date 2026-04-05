import { motion } from 'framer-motion';
import { ArrowRight, Rocket, Star, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80"
          alt="Team collaboration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/80 mix-blend-multiply"></div>
        {/* Subtle particle dots overlay using CSS background */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="max-w-3xl text-center lg:text-left mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
              Building Tomorrow's <span className="text-brand-accent">Digital Solutions</span>, Today
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-justify">
              SoftNext Solutions delivers cutting-edge software, cloud, and AI-powered services to accelerate your business growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Link
              to="/#services"
              className="bg-brand-primary text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 shadow-cta hover:-translate-y-1 transition-transform duration-200"
            >
              Explore Our Services <ArrowRight size={18} />
            </Link>
            <Link
              to="/#contact"
              className="bg-transparent text-white border border-white/30 hover:bg-white/10 px-8 py-4 rounded-full font-semibold flex items-center justify-center transition-all duration-200"
            >
              Talk to an Expert
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating Stat Cards */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
        className="relative lg:absolute lg:bottom-10 left-0 right-0 z-20 mt-16 lg:mt-0"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 justify-end lg:flex">
            {[
              { label: 'Projects Delivered', value: '500+', icon: Rocket },
              { label: 'Client Satisfaction', value: '98%', icon: Star },
              { label: 'Years Experience', value: '12+', icon: Award },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
              <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 flex items-center gap-4 w-full lg:w-64 hover:bg-white/20 transition-colors duration-300">
                <div className="bg-brand-primary/20 p-3 rounded-full text-brand-accent">
                  <Icon size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
