import { useCart } from '../context/CartContext';

export default function ProductCard ({ product }) {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const inCart = isInCart(product.id);

  return (
    <div className="group bg-white rounded-xl border border-[#AEC3B0]/30 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#124559]/20 hover:-translate-y-1">
      <div className="h-64 bg-[#EFF6E0]/30 p-8 flex items-center justify-center relative overflow-hidden">
        <img src={product.image} alt={product.title}
          className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"/>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-[#01161E] mb-2 line-clamp-2 h-14 leading-tight">
          {product.title}
        </h3>
        <p className="text-[#598392] text-sm mb-4 line-clamp-2 h-10 leading-relaxed font-medium">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-2 pt-4 border-t border-[#EFF6E0]">
          <span className="text-2xl font-bold text-[#124559]">
            ${product.price.toFixed(2)}
          </span>
          
          {inCart ? 
            (<button onClick={() => removeFromCart(product.id)}
              className="px-5 py-2.5 rounded-lg border-2 border-[#AEC3B0] text-[#598392] hover:bg-[#AEC3B0] hover:text-[#01161E] transition-all duration-300 font-semibold text-sm">
              Remove
            </button>)
           : 
           (<button
              onClick={() => addToCart(product)}
              className="bg-[#124559] text-[#EFF6E0] px-6 py-2.5 rounded-lg hover:bg-[#01161E] shadow-md shadow-[#124559]/30 hover:shadow-lg transition-all duration-300 font-semibold text-sm transform active:scale-95"
            >
              Add to Cart
            </button>)}
        </div>
      </div>
    </div>
  );
};

