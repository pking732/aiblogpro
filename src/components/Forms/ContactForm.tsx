import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { sendEmail } from '../../utils/emailService';
import { services } from '../../data/services';
import Input, { Textarea } from '../UI/Input';
import Button from '../UI/Button';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import type { ContactFormData } from '../../data/types';
import './ContactForm.css';

const phoneRegex = /^(\+?7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;

const schema = yup.object({
  name: yup
    .string()
    .required('Имя обязательно для заполнения')
    .min(2, 'Имя должно содержать минимум 2 символа'),
  phone: yup
    .string()
    .required('Телефон обязателен для заполнения')
    .matches(phoneRegex, 'Введите корректный российский номер телефона'),
  email: yup
    .string()
    .required('Email обязателен для заполнения')
    .email('Введите корректный email адрес'),
  message: yup.string(),
  service: yup.string(),
});

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const ContactForm = () => {
  const [formState, setFormState] = useState<FormState>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setFormState('submitting');
    
    try {
      const success = await sendEmail(data);
      
      if (success) {
        setFormState('success');
        reset();
        setTimeout(() => {
          setFormState('idle');
        }, 5000);
      } else {
        setFormState('error');
        setTimeout(() => {
          setFormState('idle');
        }, 5000);
      }
    } catch (error) {
      console.error('Ошибка отправки формы:', error);
      setFormState('error');
      setTimeout(() => {
        setFormState('idle');
      }, 5000);
    }
  };

  return (
    <div className="contact-form-wrapper">
      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <Input
          label="Имя *"
          {...register('name')}
          error={errors.name?.message}
          fullWidth
          placeholder="Ваше имя"
        />

        <Input
          label="Телефон *"
          {...register('phone')}
          error={errors.phone?.message}
          fullWidth
          placeholder="+7 (999) 123-45-67"
          type="tel"
        />

        <Input
          label="Email *"
          {...register('email')}
          error={errors.email?.message}
          fullWidth
          placeholder="your@email.com"
          type="email"
        />

        <div className="form-group">
          <label htmlFor="service" className="input-label">
            Услуга
          </label>
          <select
            id="service"
            {...register('service')}
            className="input"
          >
            <option value="">Выберите услугу</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <Textarea
          label="Сообщение"
          {...register('message')}
          error={errors.message?.message}
          fullWidth
          placeholder="Расскажите о вашем проекте..."
        />

        {formState === 'success' && (
          <div className="form-message form-message-success">
            <CheckCircle size={20} />
            <span>Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.</span>
          </div>
        )}

        {formState === 'error' && (
          <div className="form-message form-message-error">
            <AlertCircle size={20} />
            <span>Произошла ошибка при отправке. Попробуйте еще раз или свяжитесь с нами по телефону.</span>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={formState === 'submitting'}
        >
          {formState === 'submitting' ? (
            <>
              <Loader2 className="button-loader" />
              Отправка...
            </>
          ) : (
            'Отправить'
          )}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
