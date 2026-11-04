'use client';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const HeroPage = () => {
    // Ekhane multiple images er ekta array rakha holo jeta automatic slide hobe
    const images = [
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Prottek 3 second por por image change korar jonno useEffect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000); // 3 seconds

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-white py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    
                    {/* Left Content (Text & Buttons) */}
                    <div className="space-y-6 text-center md:text-left">
                        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                            ✨ দ্রুততম ফুড ডেলিভারি সার্ভিস
                        </span>
                        
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                            সুস্বাদু খাবার অর্ডার করুন <span className="text-emerald-600">মুহূর্তেই!</span>
                        </h1>
                        
                        <p className="text-slate-600 text-base sm:text-lg max-w-lg mx-auto md:mx-0">
                            আপনার পছন্দের সব সুস্বাদু খাবার এখন হাতের নাগালে। সেরা মানের উপাদান দিয়ে তৈরি খাবার পৌঁছে যাবে আপনার দরজায়, একদম গরম গরম।
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
                            <Link 
                                href="/foods" 
                                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-emerald-200 transition-all active:scale-95 text-center"
                            >
                                খাবার দেখুন
                            </Link>
                            
                            <Link 
                                href="/popular" 
                                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 font-semibold px-8 py-3.5 rounded-xl border border-slate-200 shadow-sm transition-all active:scale-95 text-center"
                            >
                                জনপ্রিয় মেনু
                            </Link>
                        </div>

                        {/* Stats Highlights */}
                        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 mt-8">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">৫০+</h3>
                                <p className="text-xs text-slate-500 font-medium">রেসিপি আইটেম</p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">৪.৯★</h3>
                                <p className="text-xs text-slate-500 font-medium">গ্রাহক রেটিং</p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">৩০ মিনিট</h3>
                                <p className="text-xs text-slate-500 font-medium">ফাস্ট ডেলিভারি</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Content (Animated Image Slider / Carousel Frame) */}
                    <div className="relative flex justify-center">
                        <div className="absolute w-72 h-72 bg-emerald-200/50 rounded-full blur-3xl -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                        
                        <div className="relative w-full max-w-md h-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-emerald-50">
                            {images.map((img, index) => (
                                <div
                                    key={index}
                                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                                        index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                                    }`}
                                >
                                    <img 
                                        src={img} 
                                        alt={`Slide ${index}`} 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ))}

                            {/* Small Indicator Dots at the bottom */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                {images.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentIndex(idx)}
                                        className={`h-2 rounded-full transition-all ${
                                            idx === currentIndex ? 'w-6 bg-emerald-600' : 'w-2 bg-white/70'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HeroPage;