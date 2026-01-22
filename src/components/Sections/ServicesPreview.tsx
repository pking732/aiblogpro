import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services } from '../../data/services';
import Card from '../UI/Card';
import Button from '../UI/Button';
import './ServicesPreview.css';

const ServicesPreview = () => {
  const previewServices = services.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="services-preview section">
      <div className="container">
        <motion.div
          className="services-preview-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Наши услуги</h2>
          <p className="section-subtitle">
            Комплексные решения для развития вашего блога и привлечения аудитории
          </p>
        </motion.div>

        <motion.div
          className="services-preview-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {previewServices.map((service) => (
            <motion.div key={service.id} variants={cardVariants}>
              <Card hover className="service-card">
                <div className="service-card-header">
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-price">{service.price}</p>
                </div>
                <p className="service-card-description">{service.description}</p>
                <ul className="service-card-features">
                  {service.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="service-card-feature">
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="service-card-link">
                  <Button variant="secondary" size="md" fullWidth>
                    Подробнее
                    <ArrowRight size={18} className="button-icon" />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="services-preview-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link to="/services">
            <Button variant="primary" size="lg">
              Все услуги
              <ArrowRight size={20} className="button-icon" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
