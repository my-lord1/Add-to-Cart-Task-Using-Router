import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartItem ({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  return (
    <div className="group p-4 sm:p-6 border-b border-[#AEC3B0]/30 last:border-b-0 hover:bg-[#EFF6E0]/20 transition-colors duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-4 w-full sm:flex-1">
          <img src={item.image} alt={item.title} className="w-20 h-20 sm:w-24 sm:h-24 object-contain bg-white border border-[#AEC3B0]/30 rounded-xl p-2 shadow-sm shrink-0"/>
          <div className="flex-1 min-w-0"> 
            <h3 className="font-bold text-base sm:text-lg text-[#01161E] mb-1 leading-tight line-clamp-2">
                {item.title}
            </h3>
            <p className="text-[#598392] text-sm font-medium">
                ${item.price.toFixed(2)} <span className="text-[#AEC3B0]">/ each</span>
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-4 sm:gap-6 pl-0 sm:pl-4">
          <div className="flex items-center gap-2 sm:gap-3 bg-white p-1 rounded-lg border border-[#AEC3B0]/30 shadow-sm">
            <button onClick={handleDecrease} className="bg-[#EFF6E0] hover:bg-[#AEC3B0] text-[#01161E] p-1.5 rounded-md transition-colors duration-200">
              <Minus size={14} />
            </button>
            <span className="font-bold text-base sm:text-lg w-6 sm:w-8 text-center text-[#124559]">{item.quantity}</span>
            <button onClick={handleIncrease} className="bg-[#EFF6E0] hover:bg-[#AEC3B0] text-[#01161E] p-1.5 rounded-md transition-colors duration-200">
              <Plus size={14} />
            </button>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <p className="font-extrabold text-lg sm:text-xl text-[#124559] w-20 sm:w-24 text-right">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button onClick={() => removeFromCart(item.id)} className="p-2 rounded-lg text-[#598392] hover:bg-red-50 hover:text-red-600 transition-all duration-300 opacity-80 hover:opacity-100" title="Remove Item">
              <Trash2 size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
