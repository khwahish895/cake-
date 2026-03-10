/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'motion/react';
import { ShoppingBag, Menu, Instagram, Twitter, Facebook, ArrowRight, Star, ChevronDown } from 'lucide-react';

// --- Types ---

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface ProductCardProps {
  key?: number | string;
  product: Product;
  index: number;
  onAddToCart: (product: Product) => void;
}

// --- Components ---

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemove 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  onRemove: (id: number) => void;
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: isOpen ? 0 : '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-white z-[60] shadow-2xl p-8 flex flex-col"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-serif italic">Your Bag</h2>
        <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
          <ChevronDown className="w-6 h-6 rotate-90" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
            <ShoppingBag className="w-12 h-12 mb-4" />
            <p className="text-sm uppercase tracking-widest font-bold">Your bag is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-4 items-center">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#f5f5f0]">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-lg">{item.title}</h3>
                <p className="text-xs opacity-60">${item.price} x {item.quantity}</p>
              </div>
              <button 
                onClick={() => onRemove(item.id)}
                className="text-xs font-bold uppercase tracking-widest text-red-500 hover:opacity-50"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="mt-8 pt-8 border-t border-black/5">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm uppercase tracking-widest font-bold opacity-40">Subtotal</span>
            <span className="text-xl font-medium">${total}</span>
          </div>
          <button className="w-full py-4 bg-[#1a1a1a] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#5A5A40] transition-colors">
            Checkout
          </button>
        </div>
      )}
    </motion.div>
  );
};

const Navbar = ({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference text-white">
      <div className="flex items-center gap-8">
        <Menu className="w-6 h-6 cursor-pointer" />
        <div className="hidden md:flex gap-6 text-xs uppercase tracking-widest font-medium">
          <a href="#shop" className="hover:opacity-50 transition-opacity">Shop</a>
          <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
          <a href="#contact" className="hover:opacity-50 transition-opacity">Contact</a>
        </div>
      </div>
      <div className="text-2xl font-serif italic tracking-tighter cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Crumb</div>
      <div className="flex items-center gap-8">
        <div className="hidden md:flex gap-6 text-xs uppercase tracking-widest font-medium">
          <a href="#" className="hover:opacity-50 transition-opacity">Search</a>
        </div>
        <button onClick={onCartClick} className="relative group">
          <ShoppingBag className="w-6 h-6 cursor-pointer group-hover:scale-110 transition-transform" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#5A5A40] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#f5f5f0]">
      <motion.div 
        style={{ y: y1, opacity }}
        className="text-center z-10 pointer-events-none"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[12vw] font-serif leading-none tracking-tighter text-[#1a1a1a]"
        >
          Artisanal <br /> <span className="italic">Indulgence</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-8 text-sm uppercase tracking-[0.3em] text-[#5A5A40] font-medium"
        >
          Experience the Difference in Every Bite
        </motion.p>
      </motion.div>

      {/* 3D Floating Cake Element */}
      <motion.div 
        style={{ rotateZ: rotate, scale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-[600px] aspect-square z-0"
      >
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotateY: [0, 10, -10, 0],
            rotateX: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="w-full h-full relative"
          style={{ perspective: 1000 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop" 
            alt="Signature Cake" 
            className="w-full h-full object-cover rounded-full shadow-2xl border-[12px] border-white"
            referrerPolicy="no-referrer"
          />
          {/* 3D Shadow */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/10 blur-2xl rounded-full" />
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Scroll to explore</span>
        <ChevronDown className="w-4 h-4 opacity-40 animate-bounce" />
      </motion.div>
    </section>
  );
};

const ProductCard = ({ product, index, onAddToCart }: ProductCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: 20 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group cursor-pointer"
      style={{ perspective: 1000 }}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-white shadow-lg transition-transform duration-500 group-hover:scale-[1.02] group-hover:-rotate-1">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-white text-black px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-[#5A5A40] hover:text-white"
          >
            Add to Bag
          </button>
        </div>
      </div>
      <div className="mt-6 flex justify-between items-start">
        <div>
          <h3 className="font-serif text-xl text-[#1a1a1a]">{product.title}</h3>
          <p className="text-xs uppercase tracking-widest text-[#5A5A40] mt-1">{product.category}</p>
        </div>
        <span className="font-medium text-[#1a1a1a]">${product.price}</span>
      </div>
    </motion.div>
  );
};

const ProductsSection = ({ onAddToCart }: { onAddToCart: (product: Product) => void }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const products: Product[] = [
    { id: 1, title: "Velvet Dream", price: 64, category: "Specialty", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&h=800&fit=crop" },
    { id: 2, title: "Golden Truffle", price: 82, category: "Luxury", image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&h=800&fit=crop" },
    { id: 3, title: "Berry Bliss", price: 58, category: "Fruity", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=800&fit=crop" },
    { id: 4, title: "Midnight Cocoa", price: 75, category: "Chocolate", image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600&h=800&fit=crop" },
    { id: 5, title: "Lemon Cloud", price: 52, category: "Fruity", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=800&fit=crop" },
    { id: 6, title: "Pistachio Rose", price: 88, category: "Luxury", image: "https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=600&h=800&fit=crop" },
    { id: 7, title: "Caramel Swirl", price: 60, category: "Specialty", image: "https://images.unsplash.com/photo-1551024601-562963525607?w=600&h=800&fit=crop" },
    { id: 8, title: "Vanilla Bean", price: 48, category: "Classic", image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600&h=800&fit=crop" },
  ];

  const categories = ['All', 'Specialty', 'Luxury', 'Fruity', 'Chocolate', 'Classic'];
  
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="shop" className="py-32 px-8 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl font-serif leading-tight text-[#1a1a1a]">
              Savor the <span className="italic">Finest</span> Ingredients in Every Slice
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat 
                ? 'bg-[#1a1a1a] text-white' 
                : 'bg-white text-[#1a1a1a] hover:bg-black/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {filteredProducts.map((product, i) => (
            <ProductCard 
              key={product.id} 
              product={product}
              index={i}
              onAddToCart={onAddToCart}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const FeatureSection = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0.4, 0.6], [5, 0]);

  return (
    <section id="about" className="relative h-[150vh] bg-[#1a1a1a] text-white overflow-hidden">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale, rotate }}
          className="relative w-[90vw] h-[80vh] rounded-[40px] overflow-hidden"
        >
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1920&h=1080&fit=crop" 
            alt="Baking Process" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-6xl md:text-8xl font-serif mb-8"
            >
              Crafted with <span className="italic">Passion</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="max-w-2xl text-lg opacity-80 font-light leading-relaxed"
            >
              At the heart of Crumb is a commitment to using only the finest, locally-sourced ingredients. 
              Our master bakers blend traditional techniques with modern artistry to create confections 
              that are as beautiful as they are delicious.
            </motion.p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-12 px-10 py-4 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest"
            >
              Our Story
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TestimonialSection = () => {
  return (
    <section className="py-32 bg-[#f5f5f0] overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center pr-20"
        >
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-7xl font-serif italic text-[#1a1a1a]/10">"The best cake I've ever tasted"</span>
              <div className="w-2 h-2 rounded-full bg-[#5A5A40]" />
              <span className="text-7xl font-serif italic text-[#1a1a1a]/10">"A visual masterpiece"</span>
              <div className="w-2 h-2 rounded-full bg-[#5A5A40]" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#1a1a1a] text-white py-24 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-2">
          <div className="text-4xl font-serif italic mb-8">Crumb</div>
          <p className="max-w-sm opacity-60 leading-relaxed mb-8">
            Elevating the dessert experience through artisanal craftsmanship and the finest ingredients.
          </p>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-[#5A5A40] transition-colors" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-[#5A5A40] transition-colors" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-[#5A5A40] transition-colors" />
          </div>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-8 opacity-40">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:opacity-50 transition-opacity">Shop All</a></li>
            <li><a href="#" className="hover:opacity-50 transition-opacity">Custom Orders</a></li>
            <li><a href="#" className="hover:opacity-50 transition-opacity">Our Story</a></li>
            <li><a href="#" className="hover:opacity-50 transition-opacity">Locations</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-8 opacity-40">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="opacity-60">hello@crumbcakes.com</li>
            <li className="opacity-60">+1 (555) 123-4567</li>
            <li className="opacity-60">123 Bakery Lane<br />New York, NY 10001</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest opacity-40 font-bold">
        <p>© 2026 Crumb, Inc. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="selection:bg-[#5A5A40] selection:text-white font-sans text-[#1a1a1a]">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={removeFromCart}
      />

      {/* Overlay for Cart */}
      {isCartOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/40 z-[55] backdrop-blur-sm"
        />
      )}
      
      <main>
        <Hero />
        
        <ProductsSection onAddToCart={addToCart} />
        
        <FeatureSection />
        
        <TestimonialSection />
        
        {/* Interactive 3D Call to Action */}
        <section className="py-32 px-8 bg-[#f5f5f0] flex justify-center">
          <motion.div 
            style={{ 
              rotateY: mousePos.x, 
              rotateX: -mousePos.y,
              perspective: 1000
            }}
            className="relative w-full max-w-4xl aspect-[21/9] rounded-[40px] overflow-hidden shadow-2xl group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=1200&h=600&fit=crop" 
              alt="Custom Cake" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-8">
              <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">Make it Your Own</h2>
              <p className="text-white/80 max-w-md mb-8 uppercase tracking-widest text-xs font-bold">
                Collaborate with our designers to create the perfect cake for your special occasion.
              </p>
              <button className="px-10 py-4 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#5A5A40] hover:text-white transition-colors">
                Customize Now
              </button>
            </div>
          </motion.div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

