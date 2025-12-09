import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiMenu, FiX, FiSearch, FiHome, FiBarChart2, FiInfo, FiMail } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const navItems = [
    { name: 'Home', path: '/', icon: FiHome },
    { name: 'Compare', path: '/compare', icon: FiBarChart2 },
    { name: 'About', path: '/about', icon: FiInfo },
    { name: 'Contact', path: '/contact', icon: FiMail },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-dark-200/80 border-b border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
              <FiSearch className="text-white text-xl" />
            </div>
            <div>
              <div className="text-xl font-bold gradient-text">PriceCompare</div>
              <div className="text-xs text-gray-500">Save More, Shop Smart</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  router.pathname === item.path
                    ? 'bg-gradient-to-r from-primary-500/10 to-secondary-500/10 text-primary-500'
                    : 'hover:bg-white/10'
                }`}
              >
                <item.icon />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
            <button
              onClick={() => router.push('/compare')}
              className="btn-primary flex items-center gap-2"
            >
              <FiSearch />
              Compare Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
          >
            {isMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 border-t border-white/10">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg my-1 ${
                      router.pathname === item.path
                        ? 'bg-gradient-to-r from-primary-500/10 to-secondary-500/10 text-primary-500'
                        : 'hover:bg-white/10'
                    }`}
                  >
                    <item.icon />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
                <button
                  onClick={() => {
                    router.push('/compare');
                    setIsMenuOpen(false);
                  }}
                  className="w-full mt-4 btn-primary flex items-center justify-center gap-2"
                >
                  <FiSearch />
                  Compare Prices
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}