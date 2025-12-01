import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

export default function ProductsPage () {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#EFF6E0]">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-[#124559] border-t-transparent rounded-full animate-spin"></div>
            <div className="text-xl font-medium text-[#124559] animate-pulse">Loading Collections...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#EFF6E0]">
        <div className="bg-red-50 p-8 rounded-2xl border border-red-100 text-center max-w-md">
            <div className="text-xl font-bold text-red-600 mb-2">Something went wrong</div>
            <div className="text-red-500">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EFF6E0] py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-[#01161E] mb-4 tracking-tighter">
            Discover Our Products
            </h1>
            <p className="text-[#598392] text-lg max-w-2xl mx-auto">
                Explore our curated collection of premium items designed for your lifestyle.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

