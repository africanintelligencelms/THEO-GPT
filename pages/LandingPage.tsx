import React, { useState } from 'react';
import { BookIcon, ShieldCheckIcon, EditIcon } from '../components/Icons';
import AuthPage from './AuthPage';

export default function LandingPage() {
    const [showAuth, setShowAuth] = useState(false);

    if (showAuth) {
        return <AuthPage />;
    }

    return (
        <div className="min-h-screen bg-stone-100 dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200">
            <header className="p-4 flex justify-between items-center bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-stone-200 dark:border-slate-700 sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <BookIcon />
                    <h1 className="text-xl font-bold">AI Bible Exposition</h1>
                </div>
                <button
                    onClick={() => setShowAuth(true)}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                >
                    Login / Sign Up
                </button>
            </header>

            <main>
                {/* Hero Section */}
                <section className="text-center py-20 px-4 bg-white dark:bg-slate-800">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
                        Deepen Your Understanding of Scripture
                    </h2>
                    <p className="max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-300 mb-8">
                        A conversational AI tool designed for doctrinally sound, evangelical Bible explanations. Explore doctrines, ask questions, and engage with the Word like never before.
                    </p>
                    <button
                        onClick={() => setShowAuth(true)}
                        className="px-8 py-4 rounded-lg bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 transition-transform hover:scale-105 shadow-lg"
                    >
                        Start Your Study
                    </button>
                </section>

                {/* Features Section */}
                <section className="py-20 px-4">
                    <div className="max-w-5xl mx-auto">
                        <h3 className="text-3xl font-bold text-center mb-12">A Platform for Growth and Governance</h3>
                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                                <div className="flex justify-center mb-4">
                                    <BookIcon />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">For the Inquisitive User</h4>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Create a free account to engage in guided study, ask complex theological questions, and track your learning journey.
                                </p>
                            </div>
                            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                                <div className="flex justify-center mb-4">
                                    <ShieldCheckIcon />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">For Theological Centers</h4>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Manager accounts allow churches and seminaries to provide doctrinally-aligned responses for their communities.
                                </p>
                            </div>
                            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                                <div className="flex justify-center mb-4">
                                    <EditIcon />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">Customizable Doctrines</h4>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Admins can fine-tune the AI's knowledge base to reflect specific theological nuances and practices. (Coming Soon)
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="text-center p-6 border-t border-stone-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                <p>&copy; {new Date().getFullYear()} AI Bible Exposition Platform. All rights reserved.</p>
            </footer>
        </div>
    );
}