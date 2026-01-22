/**
 * Форматирует телефонный номер в российский формат
 */
export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('8')) {
    return `+7${cleaned.slice(1)}`;
  }
  
  if (cleaned.startsWith('7')) {
    return `+${cleaned}`;
  }
  
  return `+7${cleaned}`;
};

/**
 * Валидирует российский телефонный номер
 */
export const isValidRussianPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  // Российские номера: +7 или 8, затем 10 цифр
  return /^(\+?7|8)?[0-9]{10}$/.test(cleaned);
};

/**
 * Обрезает текст до указанной длины с добавлением многоточия
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
};

/**
 * Прокручивает страницу к элементу плавно
 */
export const scrollToElement = (elementId: string, offset = 80): void => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
};
