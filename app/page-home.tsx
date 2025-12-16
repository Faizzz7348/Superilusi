'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Table2, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Superilusi</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A modern web application with advanced data management, beautiful calendar views, and smooth animations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Function Table Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <Table2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Function Table
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Advanced editable table with sorting, column visibility, row selection, and image gallery integration.
            </p>
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-6">
              <div>✅ Inline editing</div>
              <div>✅ Multi-column sorting</div>
              <div>✅ Column visibility toggle</div>
              <div>✅ Image gallery</div>
              <div>✅ Dark mode</div>
            </div>
            <Link href="/">
              <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                Explore <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          {/* Calendar Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Calendar
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Full-featured calendar with event management, color coding, and upcoming events list.
            </p>
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-6">
              <div>✅ Month view calendar</div>
              <div>✅ Add/edit/delete events</div>
              <div>✅ Color coding</div>
              <div>✅ Time selection</div>
              <div>✅ Event descriptions</div>
            </div>
            <Link href="/calendar">
              <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                Explore <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          {/* Floating Dock Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Floating Dock
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Beautiful animated navigation dock at the bottom of the screen with smooth interactions.
            </p>
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-6">
              <div>✅ Smooth animations</div>
              <div>✅ Gradient icons</div>
              <div>✅ Hover tooltips</div>
              <div>✅ Responsive design</div>
              <div>✅ Customizable items</div>
            </div>
            <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-default">
              Integrated <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">8</div>
            <div className="text-gray-600 dark:text-gray-400">Editable Columns</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">5+</div>
            <div className="text-gray-600 dark:text-gray-400">Color Options</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">100%</div>
            <div className="text-gray-600 dark:text-gray-400">Responsive</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">TypeScript</div>
            <div className="text-gray-600 dark:text-gray-400">Type Safe</div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Built With
          </h2>
          <div className="grid md:grid-cols-5 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">React</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">18.2.0</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">Next.js</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">13.4.16</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">TypeScript</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">5.1.6</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">Tailwind CSS</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">3.3.2</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">Framer Motion</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">10.16.4</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to explore?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Use the floating dock at the bottom to navigate between pages
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Function Table
              </button>
            </Link>
            <Link href="/calendar">
              <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Calendar
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>© 2025 Superilusi. Built with ❤️ using Next.js, React, and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
