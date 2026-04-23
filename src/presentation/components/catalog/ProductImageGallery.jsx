import { useState } from "react";

function ImageWithZoom({ src, alt }) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setPosition({ x, y });
  };

  const handleMouseEnter = () => setIsZoomed(true);
  const handleMouseLeave = () => setIsZoomed(false);

  return (
    <div
      className="relative w-full h-full overflow-hidden cursor-zoom-in"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-contain transition-transform duration-200 ${
          isZoomed ? 'scale-150' : 'scale-100'
        }`}
        style={
          isZoomed
            ? {
                transformOrigin: `${position.x}% ${position.y}%`,
              }
            : {}
        }
      />
      
    </div>
  );
}

export default function ProductImageGallery({ images = [] }) {
  const [active, setActive] = useState(images[0]);

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Imagen principal con zoom */}
      <div className="relative w-full aspect-square md:aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <ImageWithZoom src={active} alt="Imagen del producto" />
      </div>

      {/* Galería de miniaturas */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-3 sm:gap-4">
          {images.map((img, index) => {
            const isActive = active === img;
            return (
              <button
                key={index}
                onClick={() => setActive(img)}
                className={`relative rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  isActive 
                    ? "border-amber-500 dark:border-amber-600" 
                    : "border-gray-200 dark:border-neutral-700 hover:border-amber-300 dark:hover:border-amber-700"
                }`}
              >
                <img
                  src={img}
                  alt={`Miniatura ${index + 1}`}
                  className="h-20 w-full object-cover object-center"
                  loading="lazy"
                />
                {isActive && (
                  <span className="absolute inset-0 bg-amber-500/10" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}