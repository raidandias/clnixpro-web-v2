import React, { type FC } from 'react';
import { Icon } from '@iconify/react';
import Button from '@/components/elements/base/button/Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

const ErrorState: FC<ErrorStateProps> = ({
  title = 'Algo deu errado',
  description = 'Nao foi possivel carregar os dados. Tente novamente.',
  onRetry,
  className = '',
}) => {
  return (
    <div
      role="alert"
      className={`flex w-full flex-col items-center justify-center rounded-lg border border-danger-200 bg-danger-50 px-6 py-12 text-center dark:border-danger-500/30 dark:bg-danger-500/10 ${className}`}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-danger-100 text-danger-500 dark:bg-danger-500/20 dark:text-danger-400">
        <Icon icon="lucide:alert-triangle" className="h-8 w-8" />
      </div>

      <h3 className="font-sans text-base font-semibold text-muted-800 dark:text-muted-100">
        {title}
      </h3>

      {description ? (
        <p className="mt-1 max-w-md font-sans text-sm text-muted-500 dark:text-muted-400">
          {description}
        </p>
      ) : null}

      {onRetry ? (
        <div className="mt-5">
          <Button
            type="button"
            color="danger"
            variant="solid"
            shape="smooth"
            onClick={onRetry}
          >
            <Icon icon="lucide:refresh-cw" className="h-4 w-4" />
            Tentar novamente
          </Button>
        </div>
      ) : null}
    </div>
  );
};

export default ErrorState;
