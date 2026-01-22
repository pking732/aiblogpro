import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '../data/services';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import './Services.css';

const Services = () => {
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
    <div className="services-page">
      <section className="services-hero section">
        <div className="container">
          <motion.div
            className="services-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Наши услуги</h1>
            <p className="page-subtitle">
              Комплексные решения для развития вашего блога, создания контента
              и привлечения целевой аудитории
            </p>
          </motion.div>
        </div>
      </section>

      <section className="services-list section">
        <div className="container">
          <motion.div
            className="services-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {services.map((service) => (
              <motion.div key={service.id} variants={cardVariants}>
                <Card className="service-detail-card">
                  <div className="service-detail-header">
                    <h2 className="service-detail-title">{service.title}</h2>
                    <p className="service-detail-price">{service.price}</p>
                  </div>
                  <p className="service-detail-description">{service.description}</p>
                  <ul className="service-detail-features">
                    {service.features.map((feature, index) => (
                      <li key={index} className="service-detail-feature">
                        <CheckCircle size={20} className="feature-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contacts" className="service-detail-link">
                    <Button variant="primary" size="lg" fullWidth>
                      Заказать услугу
                      <ArrowRight size={20} className="button-icon" />
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
