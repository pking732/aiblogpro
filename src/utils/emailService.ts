import emailjs from '@emailjs/browser';
import type { ContactFormData } from '../data/types';

// Инициализация EmailJS (нужно будет указать публичный ключ)
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';

export const sendEmail = async (data: ContactFormData): Promise<boolean> => {
  try {
    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      console.warn('EmailJS не настроен. Проверьте переменные окружения.');
      // В режиме разработки возвращаем успех для тестирования
      if (import.meta.env.DEV) {
        return true;
      }
      return false;
    }

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone,
      message: data.message || 'Не указано',
      service: data.service || 'Не указана услуга',
    };

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    return true;
  } catch (error) {
    console.error('Ошибка отправки email:', error);
    return false;
  }
};

export const sendEmailViaAPI = async (data: ContactFormData): Promise<boolean> => {
  try {
    const API_URL = import.meta.env.VITE_API_URL || '/api/contact';
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return response.ok;
  } catch (error) {
    console.error('Ошибка отправки через API:', error);
    return false;
  }
};
