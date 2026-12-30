
import { useState } from "react";
import {
  Search, ShoppingBag, Menu, X, Plus, Minus,
  Trash2, ArrowRight, Star
} from "lucide-react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 4500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    best: true
  },
  {
    id: 2,
    name: "Classic Sneakers",
    category: "Shoes",
    price: 6500,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    best: true
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics",
    price: 8500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    best: false
  },
  {
    id: 4,
    name: "Ladies Handbag",
    category: "Accessories",
    price: 3500,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    best: true
  },
  {
    id: 5,
    name: "Modern Sunglasses",
    category: "Accessories",
    price: 2200,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    best: false
  },
  {
    id: 6,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 1800,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    best: true
  },
  {
    id: 7,
    name: "Running Shoes",
    category: "Shoes",
    price: 5500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    best: false
  },
  {
    id: 8,
    name: "Travel Backpack",
    category: "Accessories",
    price: 4000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    best: false
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, amount) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + amount }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const filteredProducts = products.filter(product =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = (price) =>
    "Rs. " + price.toLocaleString("en-PK");

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <a href="#home" className="logo">
          SHOP<span>ZONE.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Shop</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            <ShoppingBag size={22} />
            <span>{totalItems}</span>
          </button>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">NEW COLLECTION 2026</p>
          <h1>Discover Your<br />Perfect Style</h1>
          <p>
            Explore the latest trends and find your
            favorite products at amazing prices.
          </p>
          <a href="#products" className="shop-btn">
            Shop Now <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" id="categories">
        <div className="section-heading">
          <p>EXPLORE OUR COLLECTION</p>
          <h2>Shop By Category</h2>
        </div>

        <div className="categories">
          {[
            ["All", "🛍️"],
            ["Electronics", "🎧"],
            ["Fashion", "👕"],
            ["Shoes", "👟"],
            ["Accessories", "👜"]
          ].map(([name, emoji]) => (
            <button
              key={name}
              className={category === name ? "category active" : "category"}
              onClick={() => {
                setCategory(name);
                document.getElementById("products").scrollIntoView();
              }}
            >
              <span>{emoji}</span>
              {name}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section" id="products">
        <div className="section-heading">
          <p>OUR PRODUCTS</p>
          <h2>Featured Products</h2>
        </div>

        <div className="products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {product.best && <span className="sale-tag">BEST SELLER</span>}
                </div>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="rating">
                    <Star size={15} fill="#f5a623" color="#f5a623" />
                    {product.rating}
                  </div>
                  <div className="product-bottom">
                    <strong>{formatPrice(product.price)}</strong>
                    <button onClick={() => addToCart(product)}>
                      Add to Cart <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="best-section">
        <div>
          <p>POPULAR CHOICES</p>
          <h2>Best Selling Products</h2>
          <p>Our customers' favorite products, all in one place.</p>
        </div>
        <a href="#products">Explore Products <ArrowRight size={18} /></a>
      </section>

      {/* SHOPPING CART */}
      {showCart && (
        <div className="cart-overlay">
          <div className="cart-panel">
            <div className="cart-header">
              <h2>Shopping Cart ({totalItems})</h2>
              <button onClick={() => setShowCart(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty!</p>
            ) : (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-details">
                      <h4>{item.name}</h4>
                      <strong>{formatPrice(item.price)}</strong>

                      <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, -1)}>
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>
                          <Plus size={14} />
                        </button>
                        <button onClick={() => removeItem(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <h3>Total: {formatPrice(totalPrice)}</h3>
                  <button onClick={() => alert("Checkout coming soon!")}>
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer id="footer">
        <div className="footer-content">
          <div>
            <h2>SHOP<span>ZONE.</span></h2>
            <p>Your destination for quality products and amazing shopping.</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#products">Shop</a>
            <a href="#categories">Categories</a>
          </div>

          <div>
            <h3>Customer Service</h3>
            <a href="#footer">Contact Us</a>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Help Center</a>
          </div>
        </div>

        <div className="copyright">
          © 2026 SHOPZONE. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
