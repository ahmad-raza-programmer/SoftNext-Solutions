import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const stats = [
    { label: 'Projects Delivered', value: '500+' },
    { label: 'Team Members', value: '50+' },
    { label: 'Years Experience', value: '12+' },
    { label: 'Countries Served', value: '30+' },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-brand-section overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80" 
                alt="SoftNext Solutions Team" 
                loading="lazy"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-accent/20 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-primary/20 rounded-full blur-2xl -z-10"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-text mb-6">
              We Are SoftNext Solutions
            </h2>
            <div className="space-y-4 text-brand-muted text-lg mb-10">
              <p className="text-justify">
                Founded on the belief that technology should empower rather than complicate, SoftNext Solutions has been at the forefront of digital innovation for over a decade. We partner with forward-thinking organizations to build robust, scalable software that solves complex business challenges.
              </p>
              <p className="text-justify">
                Our mission is to bridge the gap between visionary ideas and technical execution. With a global team of passionate engineers, designers, and strategists, we deliver excellence in every line of code, ensuring our clients stay ahead in a rapidly evolving digital landscape.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="border-l-4 border-brand-primary pl-4">
                  <div className="text-3xl font-bold text-brand-text mb-1">{stat.value}</div>
                  <div className="text-sm text-brand-muted font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <Link
              to="/#team"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-semibold rounded-full text-white bg-brand-primary shadow-cta hover:-translate-y-0.5 transition-transform duration-200"
            >
              Meet Our Team <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
