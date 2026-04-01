import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, UploadCloud, Loader2 } from 'lucide-react';

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await fetch('/api/images');
      const data = await res.json();
      if(data.items && data.items.length > 0) {
        setGalleryItems(data.items);
      } else {
        setGalleryItems([]);
      }
    } catch(err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if(!file) return;

    const formData = new FormData();
    formData.append('image', file);
    // Use filename as a makeshift caption, prettified
    const prettyCaption = file.name.split('.')[0].replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    formData.append('caption', prettyCaption);

    setUploading(true);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      if(res.ok) {
        await fetchImages();
      }
    } catch(err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
      e.target.value = null;
    }
  };

  const handleImageError = (e, fallbackText) => {
    e.target.src = `https://placehold.co/800x600/1e3a5f/d4af37?text=${encodeURIComponent(fallbackText)}`;
  };

  const renderGridRows = () => {
    const rows = [];
    let i = 0;
    let useTwo = true;
    
    // Fallback if empty
    if(galleryItems.length === 0 && !loading) {
        return (
            <div className="flex justify-center items-center h-40 border border-dashed border-white/20 rounded-xl">
                <p className="text-gray-400 font-light">No photos yet. Click Upload to add your first photo.</p>
            </div>
        );
    }

    while(i < galleryItems.length) {
      const size = useTwo ? 2 : 3;
      const chunk = galleryItems.slice(i, i + size);
      
      const isTopRowStyles = useTwo ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 sm:grid-cols-3";
      const aspectClass = useTwo ? "aspect-[4/3] md:min-h-[300px]" : "aspect-square md:aspect-[3/4]";
      
      rows.push(
        <div key={`row-${i}`} className={`grid ${isTopRowStyles} gap-4 md:gap-6`}>
          {chunk.map((item, index) => (
            <motion.div
              key={item.src + index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImg(item.src)}
              className={`relative cursor-pointer overflow-hidden rounded-xl border border-white/10 hover:border-royal-gold/50 shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all group ${aspectClass}`}
            >
              <img 
                src={item.src} 
                alt={item.caption} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                onError={(e) => handleImageError(e, `Loading: ${item.caption}`)}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                <ZoomIn className="text-royal-gold w-10 h-10 mb-3 transform scale-50 group-hover:scale-100 transition-transform duration-500" />
                <h3 className="text-white font-heading text-xl md:text-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500 text-center px-4">{item.caption}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      );
      i += size;
      useTwo = !useTwo; // alternate rows
    }
    return rows;
  };

  return (
    <section className="relative py-20 bg-royal-dark" id="gallery">
      <div className="container mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 relative"
        >
          <h2 className="text-4xl md:text-5xl font-heading text-royal-gold mb-4">My Photos</h2>
          <div className="h-[1px] w-24 bg-royal-gold mx-auto mb-8"></div>
          
          {/* Elegant Upload Button */}
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleUpload} 
          />
          <button 
            onClick={() => fileInputRef.current.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 px-6 py-2 border border-royal-gold text-royal-gold rounded-full hover:bg-royal-gold hover:text-black transition-colors duration-300 shadow-[0_0_10px_rgba(212,175,55,0.2)] disabled:opacity-50"
          >
            {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
            <span className="font-heading tracking-wide uppercase text-sm">Upload Photo</span>
          </button>
        </motion.div>

        {/* Dynamic Grid Layout */}
        <div className="max-w-6xl mx-auto flex flex-col gap-4 md:gap-6">
          {loading ? (
             <div className="flex justify-center items-center h-40">
                 <Loader2 className="w-10 h-10 text-royal-gold animate-spin" />
             </div>
          ) : renderGridRows()}
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-royal-gold transition-colors z-[210] p-2 bg-black/50 rounded-full"
              onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: "spring", damping: 25 }}
              src={selectedImg}
              alt="Full screen preview"
              className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-[0_0_40px_rgba(212,175,55,0.5)] border border-royal-gold/20"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => handleImageError(e, "Preview Unavailable")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
