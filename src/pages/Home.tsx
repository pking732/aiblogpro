import Hero from '../components/Sections/Hero';
import ServicesPreview from '../components/Sections/ServicesPreview';
import Advantages from '../components/Sections/Advantages';
import AIRevolution from '../components/Sections/AIRevolution';
import Reviews from '../components/Sections/Reviews';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <ServicesPreview />
      <Advantages />
      <AIRevolution />
      <Reviews />
    </div>
  );
};

export default Home;
