import React from 'react';

const FoodDetailPage = async ({ params }) => {
    // ফোল্ডারের নাম [foodId] অনুযায়ী এখানে foodId ব্যবহার করা হলো
    const { foodId } = await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`);
    const data = await res.json();
    const food = data?.data || {};

    const {
        dish_name,
        category,
        alternative_names = [],
        main_ingredients = [],
        approximate_nutrition_per_serving,
        price,
        rating,
        image_link,
        possible_price_in_dhaka = {},
        cuisine
    } = food;

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                {/* Header Image */}
                {image_link && (
                    <div className="w-full h-72 sm:h-96 bg-gray-50 flex items-center justify-center p-4">
                        <img
                            src={image_link}
                            alt={dish_name}
                            className="h-full w-full object-contain rounded-2xl"
                        />
                    </div>
                )}

                <div className="p-6 sm:p-8 space-y-6">
                    {/* Category, Rating & Title */}
                    <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                                {category || 'Dish'} {cuisine ? `• ${cuisine}` : ''}
                            </span>
                            {rating && (
                                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
                                    ★ <span>{rating}</span>
                                </div>
                            )}
                        </div>

                        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-2">
                            {dish_name}
                        </h1>

                        {/* Alternative Names */}
                        {alternative_names.length > 0 && (
                            <p className="text-sm text-gray-500">
                                Also known as: <span className="font-medium text-gray-700">{alternative_names.join(', ')}</span>
                            </p>
                        )}
                    </div>

                    {/* Price & Primary Action */}
                    <div className="flex items-center justify-between p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                        <div>
                            <p className="text-xs text-gray-500 uppercase font-medium">Price</p>
                            <p className="text-3xl font-black text-gray-900">৳{price || 'N/A'}</p>
                        </div>
                        <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-md transition-all active:scale-95">
                            Add to Cart
                        </button>
                    </div>

                    {/* Main Ingredients */}
                    {main_ingredients.length > 0 && (
                        <div>
                            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                                Main Ingredients
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {main_ingredients.map((ingredient, index) => (
                                    <span
                                        key={index}
                                        className="text-xs font-medium bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200"
                                    >
                                        {ingredient}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Nutrition Breakdown */}
                    {approximate_nutrition_per_serving && (
                        <div>
                            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                                Nutrition (Per Serving)
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {Object.entries(approximate_nutrition_per_serving).map(([key, value]) => (
                                    <div key={key} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center capitalize">
                                        <p className="text-[10px] text-gray-400 font-medium">{key}</p>
                                        <p className="text-sm font-bold text-gray-800 mt-0.5">{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Market Price Estimates (Dhaka) */}
                    {Object.keys(possible_price_in_dhaka).length > 0 && (
                        <div>
                            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                                Estimated Market Price (Dhaka)
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {Object.entries(possible_price_in_dhaka).map(([type, estimate]) => (
                                    <div key={type} className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                                        <p className="text-xs text-gray-500 capitalize">{type.replace(/_/g, ' ')}</p>
                                        <p className="text-sm font-semibold text-gray-800 mt-1">{estimate}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FoodDetailPage;