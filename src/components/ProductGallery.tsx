import { useState, useCallback } from 'react';
import type { ProductImage } from '../data/products';
import './ProductGallery.css';

interface ProductGalleryProps {
  images: ProductImage[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  }, []);

  return (
    <div className="product-gallery">
      <div
        className={`product-gallery__main ${zoom ? 'product-gallery__main--zoom' : ''}`}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={handleMouseMove}
      >
        <img
          src={images[active]?.src}
          alt={images[active]?.alt}
          className="product-gallery__main-img"
          style={{ transformOrigin: origin }}
        />
      </div>

      <div className="product-gallery__thumbs">
        {images.map((img, i) => (
          <button
            key={i}
            className={`product-gallery__thumb ${i === active ? 'product-gallery__thumb--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`View ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
