import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../UI/Button';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="hero">
      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="hero-title" variants={itemVariants}>
            Современные решения для{' '}
            <span className="hero-title-accent">вашего блога</span>
          </motion.h1>
          
          <motion.p className="hero-subtitle" variants={itemVariants}>
            Ведение блога под ключ, монтаж видео, привлечение органического трафика,
            контент-завод и ИИ аватары. Мы поможем вашему бизнесу расти.
          </motion.p>
          
          <motion.div className="hero-actions" variants={itemVariants}>
            <Link to="/services">
              <Button variant="primary" size="lg">
                Наши услуги
                <ArrowRight size={20} className="button-icon" />
              </Button>
            </Link>
            <Link to="/contacts">
              <Button variant="secondary" size="lg">
                Связаться с нами
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
