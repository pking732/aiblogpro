import { motion } from 'framer-motion';
import { Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/Forms/ContactForm';
import './Contacts.css';

const Contacts = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'info@aiblogpro.ru',
      link: 'mailto:info@aiblogpro.ru',
    },
    {
      icon: MapPin,
      label: 'Адрес',
      value: 'Москва, Россия',
      link: null,
    },
    {
      icon: Clock,
      label: 'Режим работы',
      value: 'Пн-Пт: 9:00 - 18:00',
      link: null,
    },
    {
      icon: null,
      label: 'Специальное предложение',
      value: '15% скидка на первый заказ',
      link: null,
    },
  ];

  return (
    <div className="contacts-page">
      <section className="contacts-hero section">
        <div className="container">
          <motion.div
            className="contacts-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Свяжитесь с нами</h1>
            <p className="page-subtitle">
              У вас есть вопросы или хотите обсудить проект? Мы всегда рады помочь!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contacts-content section">
        <div className="container">
          <div className="contacts-grid">
            <motion.div
              className="contacts-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="contacts-info-title">Контактная информация</h2>
              <p className="contacts-info-description">
                Свяжитесь с нами удобным для вас способом. Мы ответим в течение рабочего дня.
              </p>
              <div className="contacts-list">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div key={index} className="contact-item">
                      {Icon && (
                        <div className="contact-icon">
                          <Icon size={24} />
                        </div>
                      )}
                      <div className="contact-details">
                        <p className="contact-label">{contact.label}</p>
                        {contact.link ? (
                          <a href={contact.link} className="contact-value">
                            {contact.value}
                          </a>
                        ) : (
                          <p className="contact-value">{contact.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              className="contacts-form-wrapper"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="contacts-form-title">Отправить сообщение</h2>
              <ContactForm />
            </motion.div>
          </div>

          <motion.div
            className="contacts-map"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="contacts-map-title">Мы на карте</h2>
            <div className="map-container">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=37.6173%2C55.7558&z=12"
                width="100%"
                height="400"
                frameBorder="0"
                allowFullScreen
                title="Карта"
                style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;
