import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Reviews.css';

const reviews = [
  {
    id: 1,
    author: 'Александр Петров',
    position: 'CEO',
    company: 'TechStart',
    text: 'Работаем с AIBLOG PRO уже полгода. Трафик вырос в 3 раза, конверсия увеличилась на 40%. Команда профессионалов, которые действительно понимают, что нужно бизнесу.',
    rating: 5,
  },
  {
    id: 2,
    author: 'Мария Иванова',
    position: 'Маркетинг-директор',
    company: 'Digital Agency',
    text: 'Отличный сервис! ИИ аватары помогли нам сократить расходы на съемки на 70%. Качество контента на высшем уровне, всегда в срок.',
    rating: 5,
  },
  {
    id: 3,
    author: 'Дмитрий Смирнов',
    position: 'Основатель',
    company: 'Online School',
    text: 'Блог под ключ - это именно то, что нам было нужно. Регулярные публикации, рост аудитории, профессиональный подход. Рекомендую!',
    rating: 5,
  },
];

const Reviews = () => {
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
    <section className="reviews section">
      <div className="container">
        <motion.div
          className="reviews-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Отзывы наших клиентов</h2>
          <p className="section-subtitle">
            Более 100 довольных клиентов доверяют нам развитие своих проектов
          </p>
        </motion.div>

        <motion.div
          className="reviews-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {reviews.map((review) => (
            <motion.div key={review.id} variants={cardVariants}>
              <div className="review-card">
                <div className="review-rating">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={20} className="star-filled" />
                  ))}
                </div>
                <p className="review-text">{review.text}</p>
                <div className="review-author">
                  <div className="review-author-info">
                    <p className="review-author-name">{review.author}</p>
                    <p className="review-author-position">
                      {review.position}, {review.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
