import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCart } from '../context/CartContext';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { ProductGallery } from '../components/ProductGallery';
import { QuantitySelector } from '../components/QuantitySelector';
import { Breadcrumb } from '../components/Breadcrumb';
import { LightningLogo } from '../components/LightningLogo';
import { Button } from '../components/Button';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug ?? '');
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const relatedRef = useScrollReveal({ threshold: 0.1 });

  if (!product) {
    return (
      <div className="pdp-not-found">
        <div className="section-inner">
          <h1>Product Not Found</h1>
          <p>We couldn't find that product.</p>
          <Button variant="primary" size="lg" to="/shop">
            Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.thumbnail,
      quantity: qty,
    });
    setQty(1);
  };

  return (
    <div className="pdp">
      <section className="pdp__main">
        <div className="section-inner">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Shop', to: '/shop' },
              { label: product.name },
            ]}
          />

          <div className="pdp__grid">
            <div className="pdp__gallery">
              <ProductGallery images={product.images} />
            </div>

            <div className="pdp__info">
              <h1 className="pdp__name">{product.name}</h1>
              <p className="pdp__tagline">{product.tagline}</p>

              <div className="pdp__price">
                {product.originalPrice && (
                  <del className="pdp__price-original">${product.originalPrice.toFixed(2)}</del>
                )}
                <span className="pdp__price-current">${product.price.toFixed(2)}</span>
                {product.isSale && <span className="pdp__sale-badge">Sale</span>}
              </div>

              <div className="pdp__actions">
                <QuantitySelector value={qty} onChange={setQty} />
                <Button variant="primary" size="lg" onClick={handleAddToCart} className="pdp__add-btn">
                  Add to Cart
                </Button>
              </div>

              <div className="pdp__description">
                <p>{product.description}</p>
              </div>

              <ul className="pdp__features">
                {product.features.map((f, i) => (
                  <li key={i} className="pdp__feature">
                    <LightningLogo size={14} color="var(--color-brand-purple)" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {product.category === 'trainer' && (
                <div className="pdp__trust">
                  <div className="pdp__trust-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <span>Patent Pending</span>
                  </div>
                  <div className="pdp__trust-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                    <span>30-Day Guarantee</span>
                  </div>
                  <div className="pdp__trust-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
                    </svg>
                    <span>Pro-Approved</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pdp__reviews">
        <div className="section-inner">
          <h2 className="pdp__reviews-title">Customer Reviews</h2>
          <div className="pdp__reviews-empty">
            <p>No reviews yet. Be the first to share your experience with the {product.name}.</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pdp__related">
          <div className="section-inner reveal" ref={relatedRef}>
            <h2 className="pdp__related-title reveal-delay-1">You Might Also Like</h2>
            <div className="pdp__related-grid">
              {related.map((p, i) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  className={`pdp__related-card reveal-delay-${Math.min(i + 2, 4)}`}
                >
                  <div className="pdp__related-img">
                    <img src={p.thumbnail} alt={p.name} loading="lazy" />
                  </div>
                  <div className="pdp__related-info">
                    <h3>{p.name}</h3>
                    <span className="pdp__related-price">${p.price.toFixed(2)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
