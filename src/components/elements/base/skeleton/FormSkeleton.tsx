import React, { type FC } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface FormSkeletonProps {
  fields?: number;
  className?: string;
}

const FormSkeleton: FC<FormSkeletonProps> = ({
  fields = 4,
  className = '',
}) => {
  const fieldKeys = Array.from({ length: fields }, (_, index) => index);

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Carregando formulario"
      className={`w-full space-y-5 rounded-lg border border-muted-200 bg-white p-5 dark:border-muted-700 dark:bg-muted-800 ${className}`}
    >
      {fieldKeys.map((field) => (
        <div key={`field-${field}`} className="space-y-2">
          {/* Label */}
          <Skeleton height={12} width="30%" />
          {/* Input */}
          <Skeleton height={40} borderRadius={8} />
        </div>
      ))}

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Skeleton height={40} width={110} borderRadius={8} />
        <Skeleton height={40} width={130} borderRadius={8} />
      </div>
    </div>
  );
};

export default FormSkeleton;
