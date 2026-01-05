import React, { useState, useEffect } from 'react';

const FakeStoreViewer = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://fakestoreapi.com/products?limit=4'); // Limiting to 4 for the viewer
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();
                setProducts(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="p-8 text-center bg-white rounded-xl shadow-sm border border-gray-100 min-h-[300px] flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                <p className="text-gray-500 font-medium">Loading amazing products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center bg-red-50 rounded-xl shadow-sm border border-red-100 min-h-[300px] flex flex-col items-center justify-center">
                <div className="text-4xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-red-700 mb-2">Oops! Something went wrong</h3>
                <p className="text-red-600">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {products.map(product => (
                <div key={product.id} className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                    <div className="w-20 h-20 flex-shrink-0 bg-white p-2 rounded-lg border">
                        <img src={product.image} alt={product.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-800 truncate mb-1" title={product.title}>{product.title}</h4>
                        <p className="text-xs text-indigo-600 font-bold uppercase mb-2">{product.category}</p>
                        <div className="flex items-center justify-between">
                            <span className="font-bold text-lg text-slate-800">${product.price}</span>
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">★ {product.rating.rate}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FakeStoreViewer;
