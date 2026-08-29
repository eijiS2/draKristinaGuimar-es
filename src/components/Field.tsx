import { forwardRef, useId } from 'react';
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
  ReactNode,
} from 'react';

/* Campos em estilo editorial: filete inferior em vez de caixa, sobre fundo ink.
   Todo campo expõe label real, aria-invalid e aria-describedby. */

const CONTROL =
  'peer w-full min-h-tap bg-transparent px-0 py-2xs font-body text-body text-on-ink ' +
  'border-0 border-b-hairline border-on-ink/25 rounded-none ' +
  'transition-colors duration-micro ease-editorial ' +
  'placeholder:text-on-ink-muted/60 ' +
  'hover:border-on-ink/45 focus:border-bronze focus:outline-none ' +
  'aria-[invalid=true]:border-clay';

const LABEL = 'u-eyebrow text-on-ink-muted';

type FieldShellProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
  className?: string;
};

function FieldShell({
  id,
  label,
  error,
  hint,
  required,
  children,
  className = '',
}: FieldShellProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-2xs ${className}`}>
      <label htmlFor={id} className={LABEL}>
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-3xs text-bronze-light">
            *
          </span>
        ) : (
          <span className="ml-2xs normal-case tracking-normal opacity-70">(opcional)</span>
        )}
      </label>

      {children({ id, describedBy, invalid: Boolean(error) })}

      {hint ? (
        <p id={hintId} className="text-sm text-on-ink-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-clay-light">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, hint, required, className, ...rest },
  ref,
) {
  const autoId = useId();
  const id = rest.id ?? autoId;

  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {({ describedBy, invalid }) => (
        <input
          {...rest}
          id={id}
          ref={ref}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-required={required}
          className={CONTROL}
        />
      )}
    </FieldShell>
  );
});

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  hint?: string;
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, error, hint, required, className, ...rest },
  ref,
) {
  const autoId = useId();
  const id = rest.id ?? autoId;

  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {({ describedBy, invalid }) => (
        <textarea
          {...rest}
          id={id}
          ref={ref}
          rows={rest.rows ?? 4}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-required={required}
          className={`${CONTROL} resize-y`}
        />
      )}
    </FieldShell>
  );
});

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  hint?: string;
  options: readonly string[];
  placeholder?: string;
};

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { label, error, hint, required, className, options, placeholder, ...rest },
  ref,
) {
  const autoId = useId();
  const id = rest.id ?? autoId;

  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {({ describedBy, invalid }) => (
        <select
          {...rest}
          id={id}
          ref={ref}
          defaultValue=""
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-required={required}
          className={`${CONTROL} appearance-none bg-[length:14px] bg-[right_center] bg-no-repeat pr-md [background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%23B3BCAF%27%20stroke-width%3D%271.5%27%3E%3Cpath%20d%3D%27m6%209%206%206%206-6%27%2F%3E%3C%2Fsvg%3E")]`}
        >
          <option value="" disabled className="bg-ink-soft text-on-ink">
            {placeholder ?? 'Selecione uma opção'}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="bg-ink-soft text-on-ink">
              {option}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
});

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode;
  error?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, error, className = '', ...rest },
  ref,
) {
  const autoId = useId();
  const id = rest.id ?? autoId;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`flex flex-col gap-2xs ${className}`}>
      <div className="flex items-start gap-2xs">
        {/*
          O próprio <input> ocupa os 44x44 exigidos (transparente, por cima);
          a caixa de 18px é só o desenho. A margem negativa devolve o
          alinhamento ótico à coluna do texto sem encolher o alvo de toque.
        */}
        <span className="relative -my-[13px] -ml-[13px] flex h-tap w-tap shrink-0 items-center justify-center">
          <input
            {...rest}
            id={id}
            ref={ref}
            type="checkbox"
            aria-invalid={Boolean(error)}
            aria-describedby={errorId}
            className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-sm bg-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none flex h-[1.15rem] w-[1.15rem] items-center justify-center rounded-xs border-hairline border-on-ink/35 transition-colors duration-micro peer-hover:border-on-ink/60 peer-checked:border-regen peer-checked:bg-regen peer-checked:[&>svg]:opacity-100"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-full w-full scale-75 text-ink opacity-0 transition-opacity duration-micro"
            >
              <path
                d="m3.5 8.5 3 3 6-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
        <label htmlFor={id} className="cursor-pointer py-xs text-sm text-on-ink-muted">
          {label}
        </label>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-clay-light">
          {error}
        </p>
      ) : null}
    </div>
  );
});
