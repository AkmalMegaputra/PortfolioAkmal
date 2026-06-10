import { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [darkTheme, setDarkTheme] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkTheme(false);
      document.body.classList.add('light-theme');
    } else {
      setDarkTheme(true);
      document.body.classList.remove('light-theme');
    }
  }, []);

  const toggleTheme = () => {
    if (darkTheme) {
      document.body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
      setDarkTheme(false);
    } else {
      document.body.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
      setDarkTheme(true);
    }
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#111] dark:bg-[#111] light-theme:bg-white border-b border-[#333] light-theme:border-gray-200 transition-colors">
      <div className="max-w-5xl mx-auto px-6 flex justify-between items-center h-16">
        <a href="#home" className="font-bold text-xl tracking-tight text-white dark:text-white light-theme:text-black">
          Akmal.
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-400 hover:text-white light-theme:text-gray-600 light-theme:hover:text-black transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button
            onClick={toggleTheme}
            className="text-gray-400 hover:text-white light-theme:text-gray-600 light-theme:hover:text-black"
          >
            {darkTheme ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center space-x-4 md:hidden">
          <button onClick={toggleTheme} className="text-gray-400 hover:text-white light-theme:text-gray-600">
            {darkTheme ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white light-theme:text-gray-600">
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-[#333] light-theme:border-gray-200 bg-[#111] light-theme:bg-white p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-medium text-gray-300 light-theme:text-gray-700"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
