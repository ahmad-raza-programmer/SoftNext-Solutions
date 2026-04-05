import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden animate-shimmer text-center py-16 px-6 sm:px-12 shadow-2xl"
        >
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto text-center">
              Let's collaborate to turn your vision into a powerful digital reality. Our experts are ready to discuss your next big project.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/#contact"
                className="bg-white text-brand-primary px-8 py-4 rounded-full font-bold shadow-lg hover:-translate-y-1 transition-transform duration-200"
              >
                Start a Project
              </Link>
              <Link
                to="/#contact"
                className="bg-transparent text-white border-2 border-white/50 hover:bg-white/10 px-8 py-4 rounded-full font-bold transition-all duration-200"
              >
                Schedule a Call
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
