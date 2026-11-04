import Link from 'next/link';
import React from 'react';

const FoodCard = ({ food }) => {
    const {
        id,
        dish_name,
        category,
        price,
        rating,
        image_link
    } = food || {};

    return (
        <div className=" max-w-sm rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
            {image_link && (
                <div className="relative w-full h-52 bg-gray-50 flex items-center justify-center overflow-hidden p-2">
                    <img 
                        src={image_link} 
                        alt={dish_name || 'Food Image'} 
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-300 rounded-xl"
                    />
                </div>
            )}

            <div className="p-5 pb-3">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                        {category || 'Dish'}
                    </span>
                    {rating && (
                        <div className="flex items-center gap-1 text-amber-500 font-semibold text-sm">
                            ★ <span>{rating}</span>
                        </div>
                    )}
                </div>

                <h2 className="text-lg font-bold text-gray-800 line-clamp-1 hover:text-emerald-600 transition-colors">
                    {dish_name}
                </h2>
            </div>

            <div className="p-5 pt-3 border-t border-gray-100 bg-gray-50/40 mt-3 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase font-medium">Price</p>
                        <p className="text-xl font-extrabold text-gray-900">
                            ৳{price || 'N/A'}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <button className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs py-2.5 rounded-xl transition-all border border-emerald-200 active:scale-95 flex items-center justify-center gap-1">
                        Add to Cart
                    </button>
                    <Link href={`/foods/${id}`} className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2.5 rounded-xl transition-all shadow-sm active:scale-95 flex items-center justify-center">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;