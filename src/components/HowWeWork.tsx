import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

export default function HowWeWork() {
  const steps = [
    {
      id: 1,
      title: 'Discovery & Planning',
      description: 'We analyze your requirements, define goals, and create a strategic roadmap.',
      icon: Search
    },
    {
      id: 2,
      title: 'Design & Prototype',
      description: 'Crafting intuitive user experiences and visual designs for your approval.',
      icon: PenTool
    },
    {
      id: 3,
      title: 'Development & Testing',
      description: 'Agile development with rigorous quality assurance and security testing.',
      icon: Code2
    },
    {
      id: 4,
      title: 'Launch & Support',
      description: 'Seamless deployment followed by ongoing maintenance and optimization.',
      icon: Rocket
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-brand-text mb-4"
          >
            How We Work
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-muted text-lg text-center"
          >
            A proven, transparent process that ensures your project is delivered on time and exceeds expectations.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-brand-border -translate-y-1/2 border-t-2 border-dashed border-brand-border z-0 -mt-[5px] mb-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.5 }}
                  className="relative z-10 flex flex-col items-center text-center bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl border border-brand-border lg:border-none shadow-sm lg:shadow-none"
                >
                  <div className="w-16 h-16 bg-brand-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-6 shadow-cta relative">
                    <Icon size={28} />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-brand-accent rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">
                      {step.id}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-brand-text mb-3">{step.title}</h3>
                  <p className="text-brand-muted text-sm text-center">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
