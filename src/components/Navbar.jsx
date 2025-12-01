import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar () {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <nav className="bg-[#01161E] text-[#EFF6E0] shadow-lg sticky top-0 z-50 border-b border-[#124559]">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/products" className="text-3xl font-bold tracking-tighter hover:text-[#AEC3B0] transition-colors duration-300">
            ShopHub
          </Link>
          <Link to="/cart" className="group flex items-center gap-2 bg-[#124559] hover:bg-[#598392] active:scale-95 text-[#EFF6E0] px-5 py-2.5 rounded-full transition-all duration-300 shadow-md relative">
            <ShoppingCart size={20} className="group-hover:-rotate-12 transition-transform duration-300" />
            <span className="font-medium tracking-wide text-sm">Cart</span>
            {cartCount > 0 && 
                (<span className="absolute -top-1.5 -right-1.5 bg-[#AEC3B0] text-[#01161E] rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-extrabold ring-2 ring-[#01161E] animate-in fade-in zoom-in duration-300">
                    {cartCount}
              </span>)}
          </Link>
        </div>
      </div>
    </nav>
  );
};
