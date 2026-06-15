import Cookies from 'js-cookie';

// Define um cookie com as opções padrão
export const setCookie = (
  name: string,
  value: string,
  days: number = 7,
): void => {
  Cookies.set(name, value, {
    secure: process.env.NODE_ENV === 'production', // Transmitir apenas em HTTPS em produção
    sameSite: 'Strict', // Proteção contra CSRF
    expires: days, // Expiração em N dias (padrão: 7 dias)
  });
};

// Obtém o valor de um cookie pelo nome
export const getCookie = (name: string): string | undefined => {
  return Cookies.get(name);
};
 
// Remove um cookie pelo nome
export const removeCookie = (name: string): void => {
  Cookies.remove(name);
};
