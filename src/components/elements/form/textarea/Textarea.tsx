import React, { type FC, type TextareaHTMLAttributes, forwardRef } from 'react';
import type { VariantProps } from 'class-variance-authority';
import { textareaVariants } from '@/components/elements/variants/textarea-variants';
import Loader from '@/components/elements/base/loader/Loader';
import type { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

type ErrorType =
  | string
  | FieldError
  | Merge<FieldError, FieldErrorsImpl<any>>
  | Element[]
  | null
  | undefined;

interface TextAreaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'color'>,
  VariantProps<typeof textareaVariants> {
  label?: string;
  error?: ErrorType;
  resize?: boolean;
  loading?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      error,
      color = 'default',
      shape = 'smooth',
      resize = false,
      loading = false,
      className: classes = '',
      ...props
    },
    ref // Captura a ref passada pelo Controller
  ) => {
    const renderError = (): React.ReactNode => {
      if (!error) return null;

      if (typeof error === 'string') {
        // Caso seja uma string, renderize com quebras de linha
        return error.split('\n').map((line, index) => (
          <React.Fragment key={index}>
            {line}
            <br />
          </React.Fragment>
        ));
      }

      if (typeof error === 'object' && 'message' in error) {
        // Cast explícito para FieldError para garantir acesso ao message
        return (error as FieldError).message;
      }

      return null;
    };

    return (
      <div className="w-full font-sans">
        {label ? <label className="text-sm text-muted-400">{label}</label> : ''}
        <div className="relative w-full text-base">
          <textarea
            ref={ref}
            rows={4}
            className={textareaVariants({
              color,
              shape,
              className: ` 
              ${classes}
              ${!resize ? 'resize-none' : ''}
              ${error ? '!border-danger-500' : ''}
              ${loading
                  ? 'pointer-events-none !text-transparent !shadow-none placeholder:!text-transparent !select-none'
                  : ''
                }
            `,
            })}
            {...props}
          ></textarea>
          {loading ? (
            <div
              className={`absolute end-0 top-0 z-0 flex h-10 w-10 items-center justify-center text-muted-400 transition-colors duration-300 peer-focus-visible:text-primary-500 dark:text-muted-500 
          `}
            >
              <Loader
                classNames={`dark:text-muted-200
                ${color === 'muted' || color === 'mutedContrast'
                    ? 'text-muted-400'
                    : 'text-muted-300'
                  }
              `}
                size={20}
                thickness={4}
              />
            </div>
          ) : (
            ''
          )}
          {error ? (
            <span className="-mt-1 block font-sans text-[0.75rem] text-danger-500">
              {renderError() ?? null}
            </span>
          ) : (
            ''
          )}
        </div>
      </div>
    );
  }
);

export default Textarea;
