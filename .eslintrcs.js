module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json', // Certifique-se de que o caminho está correto
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  plugins: [
    '@typescript-eslint',
    'react',
    'tailwindcss',
    'prettier'
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
    'plugin:react/recommended', // Regras recomendadas do React
    'next', // Configurações específicas do Next.js
    'next/core-web-vitals', // Configurações do Next.js para Core Web Vitals
  ],
  env: {
    node: true,
    jest: true,
    browser: true, // Para garantir que o React e o Next.js funcionem corretamente
  },
  settings: {
    react: {
      version: 'detect', // Detecta automaticamente a versão do React
    },
  },
  ignorePatterns: ['.eslintrc.js'],
  rules: {
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',

    // Regras específicas do React
    'react/jsx-uses-react': 'off', // Não precisa importar o React para JSX a partir do React 17
    'react/react-in-jsx-scope': 'off', // Não é necessário importar React no escopo com o React 17+

    // Regras relacionadas ao Tailwind CSS
    'tailwindcss/classnames-order': 'warn', // Organiza as classes do Tailwind
    'tailwindcss/no-custom-classname': 'off', // Permite o uso de classes personalizadas se necessário
  },
};
