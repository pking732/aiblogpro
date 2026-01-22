import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';
import './Advantages.css';

const advantages = [
  {
    icon: CheckCircle,
    title: 'Опытная команда',
    description: 'Профессионалы с многолетним опытом в создании контента и продвижении блогов',
  },
  {
    icon: Zap,
    title: 'Быстрый результат',
    description: 'Первые результаты уже через месяц работы. Постоянный рост трафика и вовлеченности',
  },
  {
    icon: Shield,
    title: 'Надежность',
    description: 'Гарантируем качество работы и соблюдение сроков. Прозрачная отчетность',
  },
  {
    icon: TrendingUp,
    title: 'Измеримый рост',
    description: 'Детальная аналитика и отчеты. Видимый рост метрик каждый месяц',
  },
];

const Advantages = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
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
    <section className="advantages section">
      <div className="container">
        <motion.div
          className="advantages-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Почему выбирают нас</h2>
          <p className="section-subtitle">
            Мы предлагаем не просто услуги, а комплексные решения для роста вашего бизнеса
          </p>
        </motion.div>

        <motion.div
          className="advantages-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <div className="advantage-card">
                  <div className="advantage-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="advantage-title">{advantage.title}</h3>
                  <p className="advantage-description">{advantage.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Advantages;
