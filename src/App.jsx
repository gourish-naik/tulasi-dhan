import { useEffect, useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import ExportScreen from './screens/ExportScreen';
import NavbarBottom from './components/NavbarBottom';
// eslint-disable-next-line no-unused-vars
import NavbarTop from './components/NavbarTop';
import { getActiveData, getThisMonthKey, getCurrentMonth, setCurrentMonth } from './utils/storage';
import { archiveCurrentMonthIfNeeded } from './utils/helpers'; // we'll create this

export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || 'home');
  const [data, setData] = useState([]);

  // Listen to hash changes
  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash.slice(1) || 'home');
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Load data on mount
  useEffect(() => {
    const entries = getActiveData();
    setData(entries);

    // Check if we need to archive or show toast
    archiveCurrentMonthIfNeeded(setData); // will implement
  }, []);

  const activeScreen = {
    home: <HomeScreen data={data} setData={setData} />,
    add: <AddScreen data={data} setData={setData} />,
    export: <ExportScreen data={data} />,
  }[route] || <HomeScreen data={data} setData={setData} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarTop active={route} />
      <main className="md:max-w-2xl md:mx-auto">
        <div className="pb-16 md:pb-0">
          {activeScreen}
        </div>
      </main>
      <NavbarBottom active={route} />
    </div>
  );
}