import React, { useState } from 'react';
import './App.css';

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Paneer Tikka Masala',
    category: 'Main Course',
    type: 'Veg',
    price: 320,
    desc: 'Char-grilled cottage cheese cubes simmered in rich spiced tomato gravy.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    name: 'Butter Chicken',
    category: 'Main Course',
    type: 'Non-Veg',
    price: 380,
    desc: 'Classic tandoori chicken cooked in velvety butter and fenugreek sauce.',
    img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: 'Crispy Corn Salt & Pepper',
    category: 'Starters',
    type: 'Veg',
    price: 210,
    desc: 'Golden fried sweet corn kernels tossed with bell peppers and crushed pepper.',
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    name: 'Hyderabadi Dum Biryani',
    category: 'Main Course',
    type: 'Non-Veg',
    price: 350,
    desc: 'Aromatic basmati rice slow-cooked with saffron, herbs, and marinated chicken.',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    name: 'Garlic Butter Naan',
    category: 'Breads',
    type: 'Veg',
    price: 75,
    desc: 'Soft leavened flatbread baked in clay oven, topped with roasted garlic.',
    img: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    name: 'Sizzling Chocolate Brownie',
    category: 'Desserts',
    type: 'Veg',
    price: 240,
    desc: 'Warm walnut brownie served with vanilla ice cream and hot fudge sauce.',
    img: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80'
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [booking, setBooking] = useState({ name: '', phone: '', date: '', guests: '2 Guests' });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const categories = ['All', 'Starters', 'Main Course', 'Breads', 'Desserts'];

  const filteredMenu = selectedCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const addToCart = (dish) => {
    const existing = cart.find(item => item.id === dish.id);
    if (existing) {
      setCart(cart.map(item => item.id === dish.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...dish, qty: 1 }]);
    }
  };

  const updateQty = (id, change) => {
    setCart(cart
      .map(item => item.id === id ? { ...item, qty: item.qty + change } : item)
      .filter(item => item.qty > 0)
    );
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleBooking = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 4000);
    setBooking({ name: '', phone: '', date: '', guests: '2 Guests' });
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">SpiceVilla <span>Bistro</span></div>
        <div className="nav-links">
          <a href="#menu" className="nav-btn" style={{ textDecoration: 'none' }}>Menu</a>
          <a href="#book" className="nav-btn" style={{ textDecoration: 'none' }}>Book Table</a>
          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            🛒 Order ({totalItems})
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Authentic Flavors, Modern Dining</h1>
        <p>Experience handcrafted Indian delicacies, sizzling tandoor specials, and warm hospitality at SpiceVilla Bistro.</p>
        <a href="#menu"><button className="hero-cta">Explore Menu</button></a>
      </header>

      {/* Menu Section */}
      <main className="container" id="menu">
        <h2 className="section-title">Our Signature Menu</h2>

        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredMenu.map(dish => (
            <div key={dish.id} className="menu-card">
              <img src={dish.img} alt={dish.name} className="menu-img" />
              <div className="menu-info">
                <div className="menu-header">
                  <span className="dish-name">{dish.name}</span>
                  <span className={`badge ${dish.type === 'Veg' ? 'veg' : 'non-veg'}`}>
                    {dish.type}
                  </span>
                </div>
                <p className="dish-desc">{dish.desc}</p>
                <div className="menu-footer">
                  <span className="price">₹{dish.price}</span>
                  <button className="add-btn" onClick={() => addToCart(dish)}>+ Add to Order</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Table Reservation Section */}
        <section className="booking-section" id="book">
          <h2 className="section-title">Reserve a Table</h2>
          {bookingSuccess && (
            <div style={{ background: '#e6f4ea', color: '#1e8e3e', padding: '12px', borderRadius: '6px', marginBottom: '16px', textAlign: 'center', fontWeight: 'bold' }}>
              ✅ Table reserved successfully! We look forward to hosting you.
            </div>
          )}
          <form className="booking-form" onSubmit={handleBooking}>
            <input
              type="text"
              placeholder="Your Full Name"
              required
              value={booking.name}
              onChange={(e) => setBooking({ ...booking, name: e.target.value })}
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              value={booking.phone}
              onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
            />
            <input
              type="date"
              required
              value={booking.date}
              onChange={(e) => setBooking({ ...booking, date: e.target.value })}
            />
            <select
              value={booking.guests}
              onChange={(e) => setBooking({ ...booking, guests: e.target.value })}
            >
              <option>2 Guests</option>
              <option>4 Guests</option>
              <option>6 Guests</option>
              <option>8+ Family Table</option>
            </select>
            <button type="submit" className="submit-btn">Confirm Reservation</button>
          </form>
        </section>
      </main>

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="modal-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3>Your Food Order</h3>
              <button onClick={() => setIsCartOpen(false)} style={{ border: 'none', background: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✖</button>
            </div>

            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#777', padding: '20px 0' }}>Your order tray is empty.</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: '0.85rem', color: '#666' }}>₹{item.price} x {item.qty}</div>
                    </div>
                    <div className="qty-controls">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  <span>Total Bill:</span>
                  <span>₹{totalAmount}</span>
                </div>
                <button
                  className="submit-btn"
                  style={{ width: '100%', marginTop: '16px' }}
                  onClick={() => {
                    alert(`Order placed successfully! Total: ₹${totalAmount}`);
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                >
                  Place Order
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 SpiceVilla Bistro • Crafted for OJT Web Development Project</p>
      </footer>
    </div>
  );
}

export default App;