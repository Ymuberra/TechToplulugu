import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from "lucide-react";

const Gallery = () => {
  const [groupedImages, setGroupedImages] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndices, setCurrentIndices] = useState<{[key: string]: number}>({});
  const [selectedImage, setSelectedImage] = useState<any>(null);

  useEffect(() => {
    fetch(`http://${window.location.hostname}:5001/api/gallery`)
      .then(res => res.json())
      .then(data => {
        const groups = data.reduce((acc: any, img: any) => {
          const key = img.event_title || img.category || "Genel";
          if (!acc[key]) acc[key] = [];
          acc[key].push(img);
          return acc;
        }, {});
        
        setGroupedImages(groups);
        
        const indices: any = {};
        Object.keys(groups).forEach(key => indices[key] = 0);
        setCurrentIndices(indices);
        
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Galeri yüklenirken hata oluştu:", err);
        setIsLoading(false);
      });
  }, []);

  const nextImg = (key: string, e: any) => {
    e.stopPropagation();
    setCurrentIndices(prev => ({
      ...prev,
      [key]: (prev[key] + 1) % groupedImages[key].length
    }));
  };

  const prevImg = (key: string, e: any) => {
    e.stopPropagation();
    setCurrentIndices(prev => ({
      ...prev,
      [key]: (prev[key] - 1 + groupedImages[key].length) % groupedImages[key].length
    }));
  };

  return (
    <Layout>
      <section className="py-24 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black tracking-[0.2em] uppercase mb-4">Galeri • Arşiv</span>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Etkinlik Albümleri</h1>
              <p className="text-muted-foreground mt-3 text-sm max-w-md mx-auto">Tüm anılarımız etkinlik bazlı düzenlenmiş şekilde burada.</p>
            </div>
          </ScrollReveal>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : Object.keys(groupedImages).length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {Object.entries(groupedImages).map(([title, eventImages]: [string, any], idx) => {
                const currentIndex = currentIndices[title] || 0;
                const currentImg = eventImages[currentIndex];

                return (
                  <ScrollReveal key={title} delay={idx * 0.1}>
                    <div className="group relative">
                      {/* Album Card Stack Effect */}
                      <div className="absolute inset-0 bg-primary/5 translate-x-2 translate-y-2 rounded-3xl -z-10" />
                      <div className="absolute inset-0 bg-primary/10 translate-x-4 translate-y-4 rounded-3xl -z-20 opacity-50" />
                      
                      <div className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-1">
                        {/* Image Container with Slider UI */}
                        <div className="relative aspect-[16/11] bg-muted overflow-hidden">
                          <img
                            src={currentImg.image_url.startsWith('http') ? currentImg.image_url : `http://${window.location.hostname}:5001${currentImg.image_url}`}
                            alt={currentImg.alt_text}
                            className="w-full h-full object-cover transition-all duration-700 cursor-pointer group-hover:scale-105"
                            onClick={() => setSelectedImage(currentImg)}
                            onError={(e: any) => { e.target.src = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80"; }}
                          />
                          
                          {/* Navigation Overlay */}
                          {eventImages.length > 1 && (
                            <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button 
                                onClick={(e) => prevImg(title, e)}
                                className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-primary transition-all flex items-center justify-center border border-white/20"
                              >
                                <ChevronLeft className="w-6 h-6" />
                              </button>
                              <button 
                                onClick={(e) => nextImg(title, e)}
                                className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white hover:bg-primary transition-all flex items-center justify-center border border-white/20"
                              >
                                <ChevronRight className="w-6 h-6" />
                              </button>
                            </div>
                          )}

                          {/* Image Counter Badge */}
                          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-[10px] font-bold border border-white/10 flex items-center gap-2">
                            <ImageIcon className="w-3 h-3 text-primary" />
                            {currentIndex + 1} / {eventImages.length}
                          </div>
                        </div>

                        {/* Text Content */}
                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest">{currentImg.category}</span>
                          </div>
                          <h3 className="text-lg font-display font-bold text-foreground leading-tight">{title}</h3>
                          <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                            {currentImg.alt_text || 'Bu etkinliğe ait özel anlar.'}
                          </p>
                          
                          <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                            <div className="flex -space-x-2">
                              {eventImages.slice(0, 3).map((smImg: any, i: number) => (
                                <div key={i} className="w-6 h-6 rounded-full border-2 border-background overflow-hidden bg-muted">
                                  <img src={smImg.image_url.startsWith('http') ? smImg.image_url : `http://${window.location.hostname}:5001${smImg.image_url}`} className="w-full h-full object-cover" />
                                </div>
                              ))}
                              {eventImages.length > 3 && (
                                <div className="w-6 h-6 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[8px] font-bold">
                                  +{eventImages.length - 3}
                                </div>
                              )}
                            </div>
                            <button 
                              onClick={() => setSelectedImage(currentImg)}
                              className="text-[10px] font-black text-foreground hover:text-primary transition-colors uppercase tracking-widest flex items-center gap-2"
                            >
                              Detayları Gör <Maximize2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted/10 rounded-3xl border-2 border-dashed border-border">
              <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Arşivimiz şu an boş görünüyor</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
            onClick={() => setSelectedImage(null)}
          >
            <Maximize2 className="w-8 h-8 rotate-45" />
          </button>
          
          <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center gap-6" onClick={e => e.stopPropagation()}>
            <img 
              src={selectedImage.image_url.startsWith('http') ? selectedImage.image_url : `http://${window.location.hostname}:5001${selectedImage.image_url}`} 
              alt={selectedImage.alt_text} 
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl shadow-primary/20 animate-in zoom-in-95 duration-500"
            />
            <div className="text-center">
              <h3 className="text-white text-xl font-display font-bold mb-2">{selectedImage.event_title || selectedImage.category}</h3>
              <p className="text-white/60 text-sm">{selectedImage.alt_text}</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
