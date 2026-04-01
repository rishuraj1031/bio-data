import { motion } from 'framer-motion';

export default function Biodata() {
  const details = [
    { label: "Name", value: "Anand Singh" },
    { label: "Rashi Name", value: "Nandprasad singh" },
    { label: "Profession", value: "Engineer" },
    { label: "Father's Name", value: "Tarkeshwar Singh" },
    { label: "Mother's Name", value: "Kiran Devi" },
    { label: "Rashi", value: "Makar" },
    { label: "Gotra", value: "Vashisht" },
    { label: "Height", value: "5 feet 5 inch" },
    { label: "Address", value: "Sahdulepur(tikari)" },
  ];

  return (
    <section className="relative min-h-screen py-20 bg-blueprint-pattern overflow-hidden" id="biodata">
      <div className="absolute inset-0 bg-gradient-to-t from-royal-dark to-transparent z-0"></div>
      
      <div className="container mx-auto px-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-8 rounded-full border border-royal-gold animate-spin border-t-transparent"></div>
            <h2 className="text-4xl md:text-5xl font-heading text-royal-gold">Biodata Details</h2>
            <div className="w-8 h-8 rounded-full border border-royal-gold animate-[spin_2s_linear_infinite_reverse] border-t-transparent"></div>
          </div>
          <div className="h-[1px] w-24 bg-royal-gold mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md border border-royal-blue/50 p-8 md:p-12 rounded-2xl shadow-[0_0_40px_rgba(13,27,42,0.8)] relative">
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-royal-gold"></div>
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-royal-gold"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-royal-gold"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-royal-gold"></div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl text-royal-gold-light border-b border-white/10 pb-2 mb-4 font-heading">Personal Details</h3>
              {details.slice(0, 5).map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-sm text-gray-400 font-light">{item.label}</span>
                  <span className="text-lg text-white font-medium">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <h3 className="text-xl text-royal-gold-light border-b border-white/10 pb-2 mb-4 font-heading">Astrological & Physical</h3>
              {details.slice(5).map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-sm text-gray-400 font-light">{item.label}</span>
                  <span className="text-lg text-white font-medium">{item.value}</span>
                </div>
              ))}
              
              <div className="pt-4">
                <h3 className="text-xl text-royal-gold-light border-b border-white/10 pb-2 mb-4 font-heading">Qualities</h3>
                <div className="flex flex-wrap gap-2">
                  {["Family oriented", "Responsible", "Hardworking", "Simple"].map((q, i) => (
                    <span key={i} className="px-3 py-1 bg-royal-blue/50 border border-royal-blue rounded-full text-sm text-gray-200">
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
