import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#EFF6E0] flex items-center justify-center p-4">
      <div className="text-center max-w-md w-full bg-white/50 backdrop-blur-sm p-12 rounded-3xl border border-white/60 shadow-xl">
        <div className="bg-white w-24 h-24 mx-auto rounded-full flex items-center justify-center shadow-sm mb-6">
            <ShoppingCart size={40} className="text-[#124559]/60" />
        </div>
        
        <h2 className="text-3xl font-extrabold text-[#01161E] mb-3 tracking-tight">Your Cart is Empty</h2>
        <p className="text-[#598392] mb-8 text-lg">Looks like you haven't added anything yet.</p>
        
        <button
          onClick={() => navigate('/products')}
          className="bg-[#124559] text-[#EFF6E0] px-8 py-3.5 rounded-full hover:bg-[#01161E] hover:scale-105 transition-all duration-300 font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#124559]/20"
        >
          <ArrowLeft size={20} />
          Start Shopping
        </button>
      </div>
    </div>
  );
};

export default EmptyCart;