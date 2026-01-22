import { motion } from 'framer-motion';
import { Sparkles, Bot, Brain, Rocket } from 'lucide-react';
import './AIRevolution.css';

const aiFeatures = [
  {
    icon: Bot,
    title: 'ИИ аватары',
    description: 'Создаем реалистичные цифровые аватары для ваших видео и презентаций',
  },
  {
    icon: Brain,
    title: 'Умный контент',
    description: 'Используем искусственный интеллект для генерации и оптимизации контента',
  },
  {
    icon: Rocket,
    title: 'Автоматизация',
    description: 'Автоматизируем рутинные задачи, чтобы вы могли сосредоточиться на главном',
  },
  {
    icon: Sparkles,
    title: 'Инновации',
    description: 'Внедряем передовые технологии для достижения лучших результатов',
  },
];

const AIRevolution = () => {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="ai-revolution section">
      <div className="container">
        <motion.div
          className="ai-revolution-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="ai-revolution-header">
            <h2 className="section-title">
              Революция в контенте с{' '}
              <span className="ai-revolution-accent">искусственным интеллектом</span>
            </h2>
            <p className="section-subtitle">
              Мы используем передовые технологии ИИ для создания качественного контента,
              который привлекает аудиторию и увеличивает конверсию
            </p>
          </div>

          <motion.div
            className="ai-revolution-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <div className="ai-feature-card">
                    <div className="ai-feature-icon">
                      <Icon size={28} />
                    </div>
                    <h3 className="ai-feature-title">{feature.title}</h3>
                    <p className="ai-feature-description">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIRevolution;
