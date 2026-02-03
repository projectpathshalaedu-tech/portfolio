import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Send, 
  Mail, 
  MapPin, 
  Phone,
  Instagram,
  CheckCircle,
  Loader2
} from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'project.pathshala.edu@gmail.com',
    href: 'mailto:project.pathshala.edu@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 94284 72174',
    href: 'tel:+15551234567',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Ahmedabad, India',
    href: '#',
  },
];

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/projectpathshala.official?igsh=c2M5M25qc3czdHRi', label: 'Instagram' },
];

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);

  const formData = new FormData();
  formData.append("access_key", "e902d1dd-13cd-44f7-b219-4882dc4addc6"); // 👈 paste your key here
  formData.append("name", formState.name);
  formData.append("email", formState.email);
  formData.append("project", formState.project);
  formData.append("message", formState.message);
  formData.append("subject", "New Contact Form Message");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      setIsSubmitted(true);
      setFormState({
        name: '',
        email: '',
        project: '',
        message: ''
      });

      setTimeout(() => setIsSubmitted(false), 5000);
    } else {
      alert("Failed to send message. Try again.");
    }

  } catch (error) {
    alert("Something went wrong!");
  }

  setIsSubmitting(false);
};


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 bg-[#1a1a2e] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#e94560]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4a574]/10 rounded-full blur-3xl" />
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
            Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mt-4 mb-6">
            Let's Build Something Amazing
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            Ready to start your next project? I'd love to hear about it. 
            Let's discuss how we can work together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl font-semibold text-white mb-8">
              Let's Connect
            </h3>
            
            <p className="text-white/60 mb-12 leading-relaxed">
              Whether you have a specific project in mind or just want to explore 
              possibilities, I'm here to help. I typically respond within 24 hours 
              and offer free initial consultations to discuss your needs.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-12">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#e94560] transition-colors">
                    <item.icon className="w-5 h-5 text-[#e94560] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40">{item.label}</div>
                    <div className="text-white group-hover:text-[#e94560] transition-colors">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white/40 text-sm mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#e94560] hover:text-white transition-all"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-20 h-20 rounded-full bg-[#e94560]/20 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-[#e94560]" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-semibold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-white/60">
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-white/60 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#e94560] transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/60 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#e94560] transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">
                      Project Type
                    </label>
                    <select
                      name="project"
                      value={formState.project}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#e94560] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">Select a project type</option>
                      <option value="web" className="bg-[#1a1a2e]">Web Development</option>
                      <option value="mobile" className="bg-[#1a1a2e]">Mobile App</option>
                      <option value="consulting" className="bg-[#1a1a2e]">Technical Consulting</option>
                      <option value="other" className="bg-[#1a1a2e]">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#e94560] transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#e94560] text-white font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-[#d4a574] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
