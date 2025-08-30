import { Home, Plus, Download } from 'lucide-react';

export default function NavbarBottom({ active }) {
  const navItems = [
    { name: 'home', label: 'Home', icon: Home, to: '#home' },
    { name: 'add', label: 'Add', icon: Plus, to: '#add' },
    { name: 'export', label: 'Export', icon: Download, to: '#export' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 flex justify-around items-center shadow-lg md:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.name;
        return (
          <a
            key={item.name}
            href={item.to}
            className={`flex flex-col items-center px-3 py-2 rounded-lg transition ${
              isActive
                ? 'text-primary'
                : 'text-gray-600 hover:text-primary-dark'
            }`}
          >
            <Icon size={24} />
            <span className="text-xs mt-1">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}