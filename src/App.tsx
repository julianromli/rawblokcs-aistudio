import { Topbar } from './components/Topbar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NewDrops } from './components/NewDrops';
import { SplitFeature } from './components/SplitFeature';
import { FeaturesBar } from './components/FeaturesBar';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <NewDrops />
        <SplitFeature />
        <FeaturesBar />
      </main>
      <Footer />
    </div>
  );
}
