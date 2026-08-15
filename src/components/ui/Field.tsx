import type { InputHTMLAttributes, Ref, TextareaHTMLAttributes } from 'react'
import { cx } from '@/lib/css'
import './Field.css'

type Shared = {
  /** Obrigatório: é o que amarra o <label> ao campo. */
  id: string
  label: string
  error?: string
}

function errorId(id: string) {
  return `${id}-erro`
}

export function Input({
  id,
  label,
  error,
  className,
  ref,
  ...rest
}: Shared & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & { ref?: Ref<HTMLInputElement> }) {
  return (
    <div className="af-field">
      <label className="af-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        ref={ref}
        className={cx('af-input', error && 'af-input-erro', className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId(id) : undefined}
        {...rest}
      />
      {error && (
        <p className="af-field-erro" id={errorId(id)}>
          {error}
        </p>
      )}
    </div>
  )
}

export function Textarea({
  id,
  label,
  error,
  className,
  rows = 5,
  ref,
  ...rest
}: Shared &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> & {
    ref?: Ref<HTMLTextAreaElement>
  }) {
  return (
    <div className="af-field">
      <label className="af-label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        ref={ref}
        rows={rows}
        className={cx('af-input', 'af-textarea', error && 'af-input-erro', className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId(id) : undefined}
        {...rest}
      />
      {error && (
        <p className="af-field-erro" id={errorId(id)}>
          {error}
        </p>
      )}
    </div>
  )
}
