import Hero from '../components/Hero';
import FeatureBanners from '../components/FeatureBanners';
import AllAboutDrivers from './AllAboutDrivers';

const Home = () => {
  return (
    <div className="relative min-h-screen bg-white">
      <Hero />
      <FeatureBanners />
      <AllAboutDrivers />
    </div>
  );
};

export default Home;





