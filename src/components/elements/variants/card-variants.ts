import { cva } from 'class-variance-authority';

export const cardVariants = cva('relative w-full transition-all duration-300', {
  variants: {
    color: {
      default:
        'border border-muted-200 bg-white dark:border-muted-700 dark:bg-muted-800',
      contrast:
        'border border-muted-200 bg-white dark:border-muted-800 dark:bg-muted-950',
      muted:
        'border border-muted-200 bg-muted-100 dark:border-muted-700 dark:bg-muted-800',
      mutedContrast:
        'border border-muted-200 bg-muted-100 dark:border-muted-800 dark:bg-muted-950',
      primary:
        'border border-primary-500 bg-primary-500/10 dark:bg-primary-500/20',
      info: 'border border-info-500 bg-info-500/10 dark:bg-info-500/20',
      success:
        'border border-success-500 bg-success-500/10 dark:bg-success-500/20',
      warning:
        'border border-warning-500 bg-warning-500/10 dark:bg-warning-500/20',
      danger: 'border border-danger-500 bg-danger-500/10 dark:bg-danger-500/20',
    },
    shape: {
      straight: '',
      rounded: 'rounded-md',
      smooth: 'rounded-lg',
      curved: 'rounded-xl',
    },
    shadow: {
      flat: 'shadow-xl shadow-muted-300/30 dark:shadow-muted-800/20',
      hover:
        'hover:shadow-xl hover:shadow-muted-300/30 dark:hover:shadow-muted-900/20',
      none: '',
    },
  },
  defaultVariants: {
    color: 'default',
    shape: 'smooth',
    shadow: 'none',
  },
});
