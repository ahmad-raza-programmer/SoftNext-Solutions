import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for small projects and startups looking to establish a digital presence.',
      features: ['Basic Web Development', 'Standard UI/UX Design', 'Shared Hosting', 'Email Support', '1 Revision'],
      isPopular: false,
      buttonText: 'Get Started'
    },
    {
      name: 'Professional',
      price: '$2,999',
      description: 'Ideal for growing businesses needing robust, scalable digital solutions.',
      features: ['Full-Stack Development', 'Premium UI/UX Design', 'Cloud Infrastructure', 'Priority Support', 'Unlimited Revisions', 'Basic SEO Setup'],
      isPopular: true,
      buttonText: 'Choose Professional'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Tailored solutions for large organizations with complex technical requirements.',
      features: ['Custom Architecture', 'Dedicated Team', 'Advanced Cybersecurity', '24/7 Phone Support', 'AI & Data Analytics', 'SLA Guarantee'],
      isPopular: false,
      buttonText: 'Contact Sales'
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-brand-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-brand-text mb-4"
          >
            Transparent Pricing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-muted text-lg text-justify"
          >
            Choose the right plan for your business needs. No hidden fees, just exceptional value.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className={`relative rounded-2xl p-8 transition-transform duration-300 hover:scale-105 ${
                plan.isPopular 
                  ? 'bg-brand-primary text-white shadow-xl shadow-brand-primary/20' 
                  : 'bg-white text-brand-text border border-brand-border'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-2 ${plan.isPopular ? 'text-white' : 'text-brand-text'}`}>
                {plan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== 'Custom' && plan.price !== 'Free' && <span className={`text-sm ${plan.isPopular ? 'text-white/80' : 'text-brand-muted'}`}>/project</span>}
              </div>
              <p className={`mb-8 text-sm text-justify ${plan.isPopular ? 'text-white/90' : 'text-brand-muted'}`}>
                {plan.description}
              </p>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={20} className={`shrink-0 ${plan.isPopular ? 'text-white' : 'text-brand-primary'}`} />
                    <span className={`text-sm font-medium ${plan.isPopular ? 'text-white' : 'text-brand-muted'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-semibold transition-colors ${
                plan.isPopular 
                  ? 'bg-white text-brand-primary hover:bg-gray-50' 
                  : 'bg-brand-section text-brand-primary hover:bg-brand-primary hover:text-white'
              }`}>
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
