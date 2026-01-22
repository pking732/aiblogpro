import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import Card from '../components/UI/Card';
import './Portfolio.css';

const categories = ['Все', 'Блог под ключ', 'Монтаж видео', 'Органический трафик', 'Контент-завод', 'ИИ аватар'];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const filteredPortfolio = selectedCategory === 'Все'
    ? portfolio
    : portfolio.filter(item => item.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="portfolio-page">
      <section className="portfolio-hero section">
        <div className="container">
          <motion.div
            className="portfolio-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Наше портфолио</h1>
            <p className="page-subtitle">
              Реальные проекты и результаты нашей работы. Каждый кейс — это история успеха наших клиентов.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="portfolio-content section">
        <div className="container">
          <motion.div
            className="portfolio-filters"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`portfolio-filter ${selectedCategory === category ? 'portfolio-filter-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <motion.div
            className="portfolio-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={selectedCategory}
          >
            {filteredPortfolio.map((item) => (
              <motion.div key={item.id} variants={cardVariants}>
                <Card hover className="portfolio-card">
                  <div className="portfolio-card-header">
                    <span className="portfolio-category">{item.category}</span>
                    <h3 className="portfolio-card-title">{item.title}</h3>
                  </div>
                  <p className="portfolio-card-description">{item.description}</p>
                  {item.results && item.results.length > 0 && (
                    <div className="portfolio-results">
                      <h4 className="portfolio-results-title">Результаты:</h4>
                      <ul className="portfolio-results-list">
                        {item.results.map((result, index) => (
                          <li key={index} className="portfolio-result-item">
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
