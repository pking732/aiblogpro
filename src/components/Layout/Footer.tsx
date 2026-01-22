import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { path: '/services', label: 'Все услуги' },
      { path: '/services#blog', label: 'Блог под ключ' },
      { path: '/services#video', label: 'Монтаж видео' },
      { path: '/services#traffic', label: 'Органический трафик' },
    ],
    company: [
      { path: '/about', label: 'О нас' },
      { path: '/portfolio', label: 'Портфолио' },
      { path: '/contacts', label: 'Контакты' },
    ],
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="logo-text">AIBLOG</span>
              <span className="logo-pro">PRO</span>
            </h3>
            <p className="footer-description">
              Современные решения для ведения блога, создания контента и привлечения трафика.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Услуги</h4>
            <ul className="footer-links">
              {footerLinks.services.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Компания</h4>
            <ul className="footer-links">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Контакты</h4>
            <ul className="footer-contacts">
              <li className="footer-contact-item">
                <Mail size={18} />
                <a href="mailto:info@aiblogpro.ru" className="footer-link">
                  info@aiblogpro.ru
                </a>
              </li>
              <li className="footer-contact-item">
                <MapPin size={18} />
                <span className="footer-text">Москва, Россия</span>
              </li>
              <li className="footer-contact-item">
                <span className="footer-text">15% скидка на первый заказ</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} AIBLOG PRO. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
