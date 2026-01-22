import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import './About.css';

const values = [
  {
    icon: Target,
    title: 'Наша миссия',
    description: 'Помогать бизнесу расти через качественный контент и современные технологии. Мы верим, что каждый проект заслуживает профессионального подхода.',
  },
  {
    icon: Users,
    title: 'Наша команда',
    description: 'Опытные специалисты в области контент-маркетинга, SEO, видеомонтажа и искусственного интеллекта. Мы постоянно развиваемся и изучаем новые технологии.',
  },
  {
    icon: Award,
    title: 'Наши достижения',
    description: 'Более 100 успешных проектов, довольные клиенты, постоянный рост. Мы гордимся результатами нашей работы и стремимся к еще большим высотам.',
  },
  {
    icon: TrendingUp,
    title: 'Наш подход',
    description: 'Индивидуальный подход к каждому клиенту, прозрачная отчетность, измеримые результаты. Мы работаем на результат, а не на процесс.',
  },
];

const About = () => {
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
    <div className="about-page">
      <section className="about-hero section">
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">О компании AIBLOG PRO</h1>
            <p className="page-subtitle">
              Мы специализируемся на создании качественного контента, ведении блогов
              и привлечении органического трафика с использованием современных технологий,
              включая искусственный интеллект.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="about-content section">
        <div className="container">
          <motion.div
            className="about-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Кто мы</h2>
            <div className="about-text">
              <p>
                AIBLOG PRO — это команда профессионалов, которая помогает бизнесу
                развиваться через качественный контент и современные технологии.
                Мы работаем с компаниями любого размера — от стартапов до крупных корпораций.
              </p>
              <p>
                Наша специализация включает ведение блогов под ключ, монтаж вертикальных видео,
                привлечение органического трафика, автоматизацию контента и создание ИИ аватаров.
                Мы используем передовые технологии для достижения лучших результатов.
              </p>
              <p>
                Каждый проект для нас — это возможность помочь клиенту достичь своих целей.
                Мы ценим прозрачность, качество и результат. Наша работа говорит сама за себя.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about-values"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <div className="value-card">
                    <div className="value-icon">
                      <Icon size={32} />
                    </div>
                    <h3 className="value-title">{value.title}</h3>
                    <p className="value-description">{value.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
