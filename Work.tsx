import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Salon website',
    description: 'A luxury salon platform with appointment booking and checkout service options also.',
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Fsb258ZW58MHx8MHx8fDA%3D',
    stats: { users: '50K+', revenue: '+340%' },
    color: '#e94560',
    preview: 'https://salon-website-46m6.vercel.app/',
  },
  {
    id: 2,
    title: 'Medical Portal',
    description: 'medical/ clinic platform connecting patients with specialists, and book their appointment with their niche doctors.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    stats: { consultations: '10K+', satisfaction: '98%' },
    color: '#d4a574',
    preview: 'https://clinic-website-nu-three.vercel.app/',
  },
  {
    id: 3,
    title: 'Restaurant website',
    description: 'Restaurant website with all the informationa and party orders booking also and reservations.',
    image: 'https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D',
    stats: { efficiency: '+200%', clients: '25+' },
    color: '#16213e',
    preview: 'https://restaurant-website-two-iota.vercel.app/',
  },
  {
    id: 4,
    title: 'Dentist Website',
    description: 'Digital marketplace empowering local artisans to sell handmade goods globally.',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVudGlzdHxlbnwwfHwwfHx8MA%3D%3D',
    stats: { clients: '500+', satisfaction: '100%' },
    color: '#e94560',
    preview: 'https://dentist-website-beryl.vercel.app/',
  },
  {
    id: 5,
    title: 'Online Learning Platform',
    description: 'Interactive learning management system with gamification and progress tracking.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
    stats: { students: '100K+', courses: '500+' },
    color: '#16213e',
    preview: 'https://online-learning-platform-nine-ruby.vercel.app/',
  },
];

export function Work() {

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >

          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">
            Portfolio
          </span>

          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#1a1a2e] mt-4 mb-6">
            Featured Projects
          </h2>

          <p className="max-w-2xl mx-auto text-[#1a1a2e]/60 text-lg">
            A selection of projects showcasing scalable and modern web applications.
          </p>

        </motion.div>

        {/* Projects Grid */}

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >

          <AnimatePresence mode="popLayout">

            {projects.map((project, index) => (

              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group relative"
              >

                <div className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-[#1a1a2e]/5">

                  {/* Image */}

                  <div className="relative aspect-[4/3] overflow-hidden">

                    <motion.img
                      src={project.image}
                      className="w-full h-full object-cover"
                      animate={{
                        scale: hoveredProject === project.id ? 1.1 : 1
                      }}
                      transition={{ duration: 0.6 }}
                    />

                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/50 to-transparent"
                      animate={{
                        opacity: hoveredProject === project.id ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Stats */}

                    <motion.div
                      className="absolute bottom-4 left-4 right-4 flex gap-4"
                      animate={{
                        opacity: hoveredProject === project.id ? 1 : 0,
                        y: hoveredProject === project.id ? 0 : 20
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key} className="text-white">
                          <div className="text-lg font-bold">{value}</div>
                          <div className="text-xs text-white/70 capitalize">{key}</div>
                        </div>
                      ))}
                    </motion.div>

                    {/* Preview Icons */}

                    <motion.div
                      className="absolute top-4 right-4"
                      animate={{
                        opacity: hoveredProject === project.id ? 1 : 0,
                        scale: hoveredProject === project.id ? 1 : 0.8
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: project.color }}
                        onClick={() => window.open(project.preview, '_blank')}
                      >
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </div>
                    </motion.div>

                  </div>

                  {/* Content */}

                  <div className="p-6">

                    <h3 className="text-xl font-semibold text-[#1a1a2e] mb-2">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#1a1a2e]/60 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                </div>

              </motion.div>

            ))}

          </AnimatePresence>

        </motion.div>

      </div>

    </section>
  );
}
