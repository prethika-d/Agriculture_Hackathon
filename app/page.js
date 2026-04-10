import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TabSwitcher from './components/TabSwitcher';
import Footer from './components/Footer';
import AuthGate from './components/AuthGate';

export default function Home() {
  return (
    <AuthGate>
      <Navbar />
      <Hero />
      <TabSwitcher />
      <Footer />
    </AuthGate>
  );
  
}
