import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Quote } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export default function CaseStudy() {
  const { id } = useParams();
  const project = portfolio.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!project) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-bold text-brand-text mb-4">Project Not Found</h1>
        <p className="text-brand-muted mb-8">The case study you are looking for doesn't exist.</p>
        <Link to="/#portfolio" className="bg-brand-primary text-white px-6 py-3 rounded-full font-semibold">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/#portfolio" 
          className="inline-flex items-center text-brand-primary hover:text-brand-accent mb-8 font-medium transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Portfolio
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="px-3 py-1 bg-brand-section text-brand-primary rounded-full text-sm font-semibold">
              {project.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-sm text-brand-muted font-medium">{tag}</span>
              ))}
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-brand-text mb-6">
            {project.title}
          </h1>
          <p className="text-xl text-brand-muted mb-12 max-w-3xl leading-relaxed text-justify">
            {project.fullDescription}
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.5, delay: 0.2 }} 
          className="rounded-3xl overflow-hidden mb-16 shadow-xl h-[400px] sm:h-[500px]"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover" 
          />
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">The Challenge</h2>
              <p className="text-brand-muted leading-relaxed text-lg text-justify">{project.challenge}</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Our Solution</h2>
              <p className="text-brand-muted leading-relaxed text-lg text-justify">{project.solution}</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-brand-text mb-6">Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.gallery.map((img, idx) => (
                  <div key={idx} className="rounded-xl overflow-hidden shadow-md aspect-video">
                    <img 
                      src={img} 
                      alt={`Gallery ${idx + 1}`} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <div className="bg-brand-section rounded-2xl p-8 border border-brand-border">
              <h3 className="text-xl font-bold text-brand-text mb-6">Key Results</h3>
              <ul className="space-y-4">
                {project.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={24} className="text-brand-primary shrink-0 mt-0.5" />
                    <span className="text-brand-text font-medium">{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-dark rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
              <div className="absolute top-4 right-4 text-white/10">
                <Quote size={80} />
              </div>
              <div className="relative z-10">
                <p className="text-lg font-medium italic mb-6 leading-relaxed text-gray-200 text-justify">
                  "{project.testimonial.quote}"
                </p>
                <div>
                  <div className="font-bold text-white">{project.testimonial.author}</div>
                  <div className="text-brand-accent text-sm">{project.testimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
