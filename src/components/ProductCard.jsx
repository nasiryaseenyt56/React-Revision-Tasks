import React from 'react';

const ProductCard = ({ title, price, image, inStock }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="aspect-square bg-gray-100 relative overflow-hidden">
                {image ? (
                    <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
                        No Image
                    </div>
                )}
                {!inStock && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold rotate-12 shadow-lg">
                            OUT OF STOCK
                        </span>
                    </div>
                )}
            </div>

            <div className="p-5">
                <h3 className="font-bold text-gray-800 mb-1 truncate" title={title}>{title}</h3>
                <p className="text-2xl font-bold text-indigo-600 mb-4">${price}</p>

                <button
                    disabled={!inStock}
                    className={`w-full py-2.5 rounded-xl font-semibold transition active:scale-95 flex items-center justify-center gap-2
                ${inStock
                            ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-200'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {inStock ? 'Add to Cart' : 'Unavailable'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
