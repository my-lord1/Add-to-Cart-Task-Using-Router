import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import EmptyCart from '../components/EmptyCart';

export default function CartPage() {
  const { cart } = useCart();

  if (cart.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="min-h-screen bg-[#EFF6E0] py-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="text-4xl font-bold text-[#01161E] mb-8 tracking-tight">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-sm border border-[#AEC3B0]/30 overflow-hidden">
                {cart.map(item => (
                    <CartItem key={item.id} item={item} />
                ))}
                </div>
            </div>
            <div className="lg:col-span-1">
                <div className="sticky top-24">
                    <CartSummary />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};