import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { PageHero } from '../components/PageHero';
import { Button } from '../components/Button';
import './ShopPage.css';

type SortKey = 'price-asc' | 'price-desc' | 'name';

export default function ShopPage() {
  const [sort, setSort] = useState<SortKey>('price-asc');
  const { addToCart } = useCart();
  const ref = useScrollReveal({ threshold: 0.08 });

  const sorted = [...PRODUCTS].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="shop-page">
      <PageHero
        eyebrow="The Shop"
        headline="Find Your Perfect Training System"
        body="From the original OneSwing Trainer to our guided Academy programs — everything you need to build a swing you can trust."
        dark
        compact
      >
        <Button variant="outline" size="md" href="#shop-grid">
          Browse Products
        </Button>
      </PageHero>

      <section className="shop-content">
        <div className="section-inner">
          <div className="shop-controls" id="shop-grid">
            <span className="shop-controls__count">{PRODUCTS.length} Products</span>
            <select
              className="shop-controls__sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>

          <div className="shop-grid reveal" ref={ref}>
            {sorted.map((product, i) => (
              <div key={product.id} className={`shop-card reveal-delay-${Math.min(i + 1, 3)}`}>
                <Link to={`/product/${product.slug}`} className="shop-card__img-wrap">
                  {product.isSale && <span className="shop-card__badge">Sale</span>}
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="shop-card__img"
                    loading="lazy"
                  />
                </Link>
                <div className="shop-card__info">
                  <Link to={`/product/${product.slug}`} className="shop-card__name">
                    {product.name}
                  </Link>
                  <p className="shop-card__tagline">{product.tagline}</p>
                  <div className="shop-card__price">
                    {product.originalPrice && (
                      <del className="shop-card__price-original">
                        ${product.originalPrice.toFixed(2)}
                      </del>
                    )}
                    <span className="shop-card__price-current">${product.price.toFixed(2)}</span>
                  </div>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() =>
                      addToCart({
                        id: product.id,
                        slug: product.slug,
                        name: product.name,
                        price: product.price,
                        originalPrice: product.originalPrice,
                        image: product.thumbnail,
                      })
                    }
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="shop-cta">
            <div className="shop-cta__inner">
              <h2 className="shop-cta__title">Not Sure Which Is Right for You?</h2>
              <p className="shop-cta__body">
                Learn how the OneSwing system works and find the perfect fit for your game.
              </p>
              <Button variant="secondary" size="lg" to="/how-it-works">
                How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
