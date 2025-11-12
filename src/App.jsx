import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data dari JSON Server
    const fetchData = async () => {
      try {
        const profileRes = await fetch('http://localhost:3000/profile');
        const aboutRes = await fetch('http://localhost:3000/about');
        
        const profile = await profileRes.json();
        const about = await aboutRes.json();
        
        setData({ profile, about });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl text-red-600">Error loading data. Make sure JSON Server is running!</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Hero profile={data.profile} />
      <About about={data.about} />
      <Contact profile={data.profile} />
      <Footer profile={data.profile} />
    </div>
  );
}

export default App;