import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Globe, 
  Smartphone, 
  Database, 
  Palette, 
  Zap, 
  MessageCircle,
  ArrowRight,
  Check
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Full-Stack Web Development',
    description: 'End-to-end web applications built with modern technologies. From concept to deployment, I handle every aspect of your digital presence.',
    features: ['React & Next.js', 'Node.js Backend', 'Database Design', 'API Development'],
    color: '#e94560',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Solutions',
    description: 'Responsive designs that work flawlessly across all devices. Your users get a seamless experience whether on desktop, tablet, or mobile.',
    features: ['Progressive Web Apps', 'React Native', 'Cross-platform', 'Touch Optimization'],
    color: '#d4a574',
  },
  {
    icon: Database,
    title: 'Cloud Architecture',
    description: 'Scalable cloud infrastructure that grows with your business. I design systems that are secure, cost-effective, and highly available.',
    features: ['AWS & Azure', 'Microservices', 'DevOps', 'Auto-scaling'],
    color: '#16213e',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that delight users. I combine aesthetics with functionality to create memorable digital experiences.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: '#e94560',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Lightning-fast applications that keep users engaged. I optimize every millisecond to ensure your app performs at its peak.',
    features: ['Core Web Vitals', 'Code Splitting', 'Caching Strategies', 'CDN Setup'],
    color: '#d4a574',
  },
  {
    icon: MessageCircle,
    title: 'Technical Consulting',
    description: 'Strategic guidance for your technical decisions. I help you navigate complex technology choices with confidence.',
    features: ['Tech Stack Selection', 'Code Reviews', 'Team Training', 'Architecture Review'],
    color: '#16213e',
  },
];

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 bg-[#1a1a2e] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">
            What I Offer
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mt-4 mb-6">
            Services Tailored to Your Success
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            From startups to enterprises, I provide comprehensive development services 
            that transform your vision into reality.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <div 
                className="relative h-full p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden transition-all duration-500"
                style={{
                  borderColor: hoveredIndex === index ? `${service.color}40` : 'rgba(255,255,255,0.1)',
                }}
              >
                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${service.color}15, transparent 40%)`,
                  }}
                />

                {/* Icon */}
                <motion.div
                  className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${service.color}20` }}
                  animate={hoveredIndex === index ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon 
                    className="w-7 h-7" 
                    style={{ color: service.color }}
                  />
                </motion.div>

                {/* Content */}
                <h3 className="relative font-display text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="relative text-white/60 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="relative space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-white/50">
                      <Check className="w-4 h-4" style={{ color: service.color }} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Arrow */}
                <motion.div
                  className="absolute bottom-8 right-8"
                  initial={{ opacity: 0, x: -10 }}
                  animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight className="w-5 h-5" style={{ color: service.color }} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 mb-6">
            Need something custom? Let's discuss your unique requirements.
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#e94560] text-white font-medium rounded-full hover:bg-[#d4a574] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule a Free Consultation
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
