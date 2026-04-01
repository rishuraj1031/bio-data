import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

export default function Contact() {
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Call Me",
      value: "+91 85217 83420",
      href: "tel:+918521783420",
      color: "hover:bg-blue-600/20 hover:border-blue-500",
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      label: "WhatsApp",
      value: "Chat with me",
      href: "https://wa.me/918521783420",
      color: "hover:bg-green-600/20 hover:border-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      ),
      label: "Instagram",
      value: "@singhsahab17_",
      href: "https://www.instagram.com/singhsahab17_/",
      color: "hover:bg-pink-600/20 hover:border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]",
    }
  ];

  return (
    <section className="relative py-20 bg-royal-dark overflow-hidden" id="contact">
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-royal-gold to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center mb-4">
            <h2 className="text-4xl md:text-5xl font-heading text-royal-gold px-4">Contact</h2>
          </div>
          <div className="h-[1px] w-24 bg-royal-gold mx-auto"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-4xl mx-auto">
          {contactMethods.map((method, idx) => (
            <motion.a
              key={idx}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`flex flex-col items-center justify-center p-8 w-full md:w-64 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm transition-all duration-300 group cursor-pointer ${method.color}`}
            >
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:border-current text-gray-400 group-hover:text-white transition-colors duration-300 relative overflow-hidden">
                {/* Mechanical Switch Style inner background indicator */}
                <div className="absolute bottom-0 w-full h-0 group-hover:h-full transition-all duration-500 bg-current opacity-10"></div>
                {method.icon}
              </div>
              <h3 className="text-xl font-heading text-white mb-2 relative z-10">{method.label}</h3>
              <p className="text-sm text-gray-400 font-light relative z-10">{method.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
      
      <footer className="mt-20 text-center text-gray-500 text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Anand Singh. All Rights Reserved.</p>
      </footer>
    </section>
  );
}
