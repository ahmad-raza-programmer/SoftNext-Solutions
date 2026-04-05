import { motion } from 'framer-motion';
import { Hexagon, Linkedin, Twitter, Github, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-primary text-white p-1.5 rounded-lg">
                <Hexagon size={24} className="fill-current" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                SoftNext Solutions
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-justify">
              Empowering businesses with cutting-edge software, cloud infrastructure, and AI-driven solutions for a digital-first world.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Github, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Services</h3>
            <ul className="space-y-4">
              {['Web Development', 'Mobile Apps', 'Cloud Solutions', 'UI/UX Design', 'Cybersecurity', 'AI & Analytics'].map(link => (
                <li key={link}>
                  <Link to="/#services" className="text-gray-400 hover:text-brand-accent transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Company</h3>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Our Portfolio', 'Blog & News', 'Testimonials', 'Contact Us'].map(link => (
                <li key={link}>
                  <Link to="/#about" className="text-gray-400 hover:text-brand-accent transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li>
                <span className="block text-white/60 text-sm mb-1">Email</span>
                <a href="mailto:hello@softnext.com" className="hover:text-brand-accent transition-colors">hello@softnext.com</a>
              </li>
              <li>
                <span className="block text-white/60 text-sm mb-1">Phone</span>
                <a href="tel:+1234567890" className="hover:text-brand-accent transition-colors">+1 (555) 123-4567</a>
              </li>
              <li>
                <span className="block text-white/60 text-sm mb-1">Office</span>
                100 Innovation Drive,<br />Tech District, CA 94105
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} SoftNext Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
