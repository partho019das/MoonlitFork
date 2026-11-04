'use client';
import FoodCard from '@/Component/FoodCart';
import { useState, useEffect } from 'react';
import SearchbrPage from '@/Searchbr'; // তোমার সার্চবারের সঠিক পাথ অনুযায়ী দেখে নিও

const FoodPage = () => {
    const [foods, setFoods] = useState([]);
    const [searchQuery, setSearchQuery] = useState(''); // এটি বাটনে ক্লিক করার পর আপডেট হবে
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchFoods() {
            try {
                const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods`);
                const data = await res.json();
                setFoods(data.data || []);
            } catch (error) {
                console.error("Error fetching foods:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchFoods();
    }, []);

    const filteredFoods = foods.filter(food => {
        // searchQuery ফাকা থাকলে বা সার্চ বাটনে ক্লিক না করলে সব দেখাবে, ক্লিক করার পর মিললে ফিল্টার করবে
        const matchesSearch = searchQuery === '' || food.dish_name?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return <div className="text-center py-20 text-lg font-semibold">Load ho raha hai...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <SearchbrPage 
                    setSearchQuery={setSearchQuery}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />
            </div>

            {filteredFoods.length === 0 ? (
                <p className="text-center text-gray-500 py-12 text-lg">Koi food nahi mila.</p>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                    {filteredFoods.map(food => (
                        <FoodCard food={food} key={food.id} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default FoodPage;