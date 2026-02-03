import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Users, Lightbulb, Heart } from 'lucide-react';

const skills = [
  { name: 'React & Next.js', level: 95 },
  { name: 'TypeScript', level: 92 },
  { name: 'Node.js & Express', level: 88 },
  { name: 'PostgreSQL & MongoDB', level: 85 },
  { name: 'AWS & Cloud Services', level: 82 },
  { name: 'UI/UX Design', level: 78 },
];

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code that stands the test of time.',
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'Building lasting relationships through transparent communication.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Staying ahead with cutting-edge technologies and best practices.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Every project receives my full dedication and attention to detail.',
  },
];

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">
            About Me
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-[#1a1a2e] mt-4">
            More Than Just Code
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              {/* Decorative element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#e94560]/20 rounded-full" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#d4a574]/10 rounded-full blur-2xl" />
              
              <div className="relative bg-white rounded-3xl p-8 shadow-xl shadow-[#1a1a2e]/5">
                <h3 className="font-display text-2xl font-semibold text-[#1a1a2e] mb-6">
                  Bridging Technology & Human Connection
                </h3>
                
                <div className="space-y-4 text-[#1a1a2e]/70 leading-relaxed">
                  <p>
                    With over 2 years in the tech industry, I've learned that the best 
                    applications aren't just about clean code—they're about understanding 
                    people. As a woman in tech leadership, I bring a unique perspective 
                    that combines technical excellence with empathetic client relationships.
                  </p>
                  <p>
                    My approach goes beyond delivering projects. I become a strategic 
                    partner, helping businesses and also students to navigate digital transformation while 
                    ensuring every stakeholder feels heard and valued. This philosophy 
                    has earned me a 100% client retention rate and countless referrals.
                  </p>
                  <p>
                    When I'm not architecting scalable systems or mentoring junior 
                    developers, you'll find me speaking at tech conferences, contributing 
                    to open-source projects, or enjoying a good cup of coffee while 
                    sketching UI ideas.
                  </p>
                </div>

                {/* Signature */}
                <div className="mt-8 pt-6 border-t border-[#1a1a2e]/10">
                  <p className="font-display text-xl italic text-[#e94560]">
                    "Code with purpose, connect with heart"
                  </p>
                  <p className="text-sm text-[#1a1a2e]/50 mt-2">— Humera Mansuri</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Skills & Values */}
          <div className="space-y-12">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="font-display text-xl font-semibold text-[#1a1a2e] mb-6">
                Technical Expertise
              </h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-[#1a1a2e]">
                        {skill.name}
                      </span>
                      <span className="text-sm text-[#1a1a2e]/50">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-[#1a1a2e]/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#e94560] to-[#d4a574] rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Values Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="spotlight group p-6 bg-white rounded-2xl border border-[#1a1a2e]/5 hover:border-[#e94560]/20 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#e94560]/10 flex items-center justify-center mb-4 group-hover:bg-[#e94560] transition-colors">
                    <value.icon className="w-5 h-5 text-[#e94560] group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="font-semibold text-[#1a1a2e] mb-1">
                    {value.title}
                  </h4>
                  <p className="text-sm text-[#1a1a2e]/60">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
