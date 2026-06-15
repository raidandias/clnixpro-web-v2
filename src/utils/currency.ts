export const formatCurrency = (value: number): string => {
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };

  return new Intl.NumberFormat('pt-BR', options).format(value);
};

export function formatToCurrency(
  value: number,
  currency: 'BRL' | 'USD' = 'BRL',
): string {
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };

  return new Intl.NumberFormat('pt-BR', options).format(value);
}

export function formatInputAsCurrency(
  input: string,
  currency: 'BRL' | 'USD' = 'BRL',
): string {
  // Remove qualquer coisa que não seja um dígito
  const numericInput = input.replace(/[^0-9]/g, '');

  // Se não houver números, retorna um valor padrão
  if (!numericInput) return formatToCurrency(0, currency);

  // Converte a string numérica para um número em centavos
  const numericValue = parseFloat(numericInput) / 100;

  // Formata o número para a moeda desejada
  return formatToCurrency(numericValue, currency);
}

export function formatCurrencyFloat(input: string): number {
  // Remover o símbolo "R$", espaços e outros caracteres não numéricos
  // Remover os pontos que são separadores de milhar
  const numero = input
    .replace(/[^\d,.-]/g, '') // Remove qualquer coisa que não seja número, vírgula ou ponto
    .replace(/\.(?=\d{3})/g, '') // Remove os pontos de separação de milhar
    .replace(',', '.'); // Substitui a vírgula por ponto para garantir formato decimal correto

  // Converter para número float
  const numeroFloat = parseFloat(numero);

  // Verifica se a conversão foi bem-sucedida, caso contrário retorna 0
  if (isNaN(numeroFloat)) {
    return 0.0;
  }

  // Retornar o número com duas casas decimais
  return Math.round(numeroFloat * 100) / 100;
}

export function parseCurrencyToNumber(value: string | number): number {
  if (typeof value === 'number') return value;
  if (!value) return 0;

  // Remove o símbolo da moeda e outros caracteres não numéricos
  const cleanValue = value
    .replace(/[^\d,.-]/g, '') // Remove qualquer coisa que não seja número, vírgula ou ponto
    .replace(/\.(?=\d{3})/g, '') // Remove os pontos de separação de milhar
    .replace(',', '.'); // Substitui a vírgula por ponto

  return Number(cleanValue) || 0;
}
