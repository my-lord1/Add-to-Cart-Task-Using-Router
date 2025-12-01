import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartSummary () {
  const navigate = useNavigate();
  const { calculateSubtotal, calculateDiscount, calculateTotal } = useCart();
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const total = calculateTotal();

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-[#124559]/5 border border-[#AEC3B0]/30 p-8">
      <h2 className="text-2xl font-bold text-[#01161E] mb-6 tracking-tight">Order Summary</h2>
      <div className="space-y-4">
        <div className="flex justify-between text-lg text-[#598392]">
          <span>Subtotal:</span>
          <span className="font-semibold text-[#01161E]">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg text-[#598392]">
          <span>Discount (10%):</span>
          <span className="font-semibold text-emerald-600">-${discount.toFixed(2)}</span>
        </div>
        <div className="border-t border-[#AEC3B0]/30 pt-4 flex justify-between text-2xl mt-4">
          <span className="font-bold text-[#01161E]">Final Total:</span>
          <span className="font-extrabold text-[#124559]">${total.toFixed(2)}</span>
        </div>
      </div>
      <button onClick={() => navigate('/products')} className="w-full mt-8 bg-[#124559] text-[#EFF6E0] py-3.5 rounded-xl hover:bg-[#01161E] shadow-md hover:shadow-lg transition-all duration-300 font-bold tracking-wide active:scale-95">
        Continue Shopping
      </button>
    </div>
  );
};

