import { Home, Plus, Download } from 'lucide-react';

export default function NavbarTop({ active }) {
  const navItems = [
    { name: 'home', label: 'Home', icon: Home, to: '#home' },
    { name: 'add', label: 'Add', icon: Plus, to: '#add' },
    { name: 'export', label: 'Export', icon: Download, to: '#export' },
  ];

  return (
    <nav className="hidden md:flex bg-white border-b border-gray-200 px-4 py-2 justify-center items-center shadow-sm">
      <div className="flex space-x-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name;
          return (
            <a
              key={item.name}
              href={item.to}
              className={`flex items-center px-3 py-2 rounded-lg transition ${
                isActive
                  ? 'bg-gray-100 text-primary'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-primary-dark'
              }`}
            >
              <Icon size={20} className="mr-2" />
              <span className="text-sm font-medium">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}