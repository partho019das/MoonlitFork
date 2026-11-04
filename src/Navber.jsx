'use client'
import Link from 'next/link';
import React from 'react';


const NavbarPage = ({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory }) => {
    return (
        <nav className="mb-16 mt-2 bg-white/80 backdrop-blur-md border-b border-emerald-100/60 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">
                    
                    {/* Brand Logo */}
                    <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-200 group-hover:scale-105 transition-transform">
                            <span className="text-lg">🌙</span>
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-slate-800">
                            Moonlit<span className="text-emerald-600">Fork</span>
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1.5 rounded-full border border-slate-200/50 flex-shrink-0">
                        <Link href="/" className="text-xs font-semibold text-slate-600 hover:text-emerald-600 px-4 py-2 rounded-full hover:bg-white transition-all">Home</Link>
                        <Link href="/foods" className="text-xs font-semibold text-slate-600 hover:text-emerald-600 px-4 py-2 rounded-full hover:bg-white transition-all">All Foods</Link>
                        <Link href="/popular" className="text-xs font-semibold text-slate-600 hover:text-emerald-600 px-4 py-2 rounded-full hover:bg-white transition-all">Popular</Link>
                    </div>

                    {/* Integrated Search Component (এখানে প্রপস পাস করে দিলাম) */}
                   

                    {/* Cart & Auth Action Buttons */}
                    <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                        <Link href="/cart" className="relative p-2 text-slate-700 hover:text-emerald-600 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                            </svg>
                            <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-extrabold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">0</span>
                        </Link>
                        <div className="h-4 w-[1px] bg-slate-200 hidden sm:block"></div>
                        <Link href="/login" className="text-xs font-semibold text-slate-700 hover:text-emerald-600 px-2 sm:px-3 py-2 transition-colors">Login</Link>
                        <Link href="/signup" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-200 active:scale-95">Sign Up</Link>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default NavbarPage;