'use client';

import React, { useEffect, useId, useState } from 'react';
import Link from 'next/link';

export function BrassStarIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <path
        d="M12 2.2l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16l-5.6 3.2 1.3-6.2L3 8.7l6.3-.7L12 2.2z"
        fill="#F4C752"
        stroke="#7A4C18"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 4.5l1.6 3.5 3.7.4-2.8 2.6.7 3.6L12 12.8"
        fill="#FFF3B0"
        opacity="0.65"
      />
    </svg>
  );
}

export function LeafSprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="28"
      height="16"
      viewBox="0 0 28 16"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        transform: flip ? 'scaleX(-1)' : undefined,
        display: 'inline-block',
      }}
    >
      <path
        d="M2 12 C9 11, 17 8, 26 4"
        fill="none"
        stroke="#4E6F3A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8 10 C6 5, 11 3, 14 7 C12 9, 10 10, 8 10 Z"
        fill="#82A65D"
        stroke="#3F5C2D"
        strokeWidth="1"
      />
      <path
        d="M15 7.5 C15 3, 20 2, 22 5.5 C20 7.5, 17 8, 15 7.5 Z"
        fill="#6F944C"
        stroke="#3F5C2D"
        strokeWidth="1"
      />
      <path
        d="M12 10.5 C14 14, 19 14, 20 10 C17.5 9.5, 14.5 9.8, 12 10.5 Z"
        fill="#8FB368"
        stroke="#3F5C2D"
        strokeWidth="1"
      />
    </svg>
  );
}

export function BrassKeyIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 20"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <circle cx="8" cy="10" r="6" fill="#F2C655" stroke="#7A4C18" strokeWidth="1.8" />
      <circle cx="8" cy="10" r="2.3" fill="#FDF5E6" stroke="#7A4C18" strokeWidth="1.2" />
      <path
        d="M14 10h15v3h-3v2.5h-2.5V13H21v2h-2.5v-2H14z"
        fill="#E5B03B"
        stroke="#7A4C18"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArchFrame({
  children,
  soft = false,
  className = '',
  style,
  showCrown = true,
}: {
  children: React.ReactNode;
  soft?: boolean;
  className?: string;
  style?: React.CSSProperties;
  showCrown?: boolean;
}) {
  return (
    <div
      className={`oms-arch-frame ${soft ? 'oms-arch-frame--soft' : ''} ${className}`.trim()}
      style={style}
    >
      {showCrown ? (
        <div className="oms-arch-crown" aria-hidden="true">
          <BrassStarIcon size={20} />
        </div>
      ) : null}
      <div className="oms-arch-inner">{children}</div>
    </div>
  );
}

export function RibbonBanner({
  title,
  as = 'h1',
  subtitle,
}: {
  title: string;
  as?: 'h1' | 'h2' | 'h3';
  subtitle?: string;
}) {
  const Heading = as;
  return (
    <div style={{ textAlign: 'center', marginBottom: '12px' }}>
      <div className="oms-ribbon">
        <LeafSprig />
        <Heading className="oms-ribbon-title">{title}</Heading>
        <LeafSprig flip />
      </div>
      {subtitle ? (
        <p className="oms-help" style={{ marginTop: '4px', fontSize: '0.92rem' }}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

export function StoryButton({
  children,
  variant = 'primary',
  full = false,
  small = false,
  type = 'button',
  disabled = false,
  onClick,
  ariaLabel,
  className = '',
  testId,
}: {
  children: React.ReactNode;
  variant?: ButtonVariant;
  full?: boolean;
  small?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      data-testid={testId}
      className={`oms-btn oms-btn--${variant} ${full ? 'oms-btn--full' : ''} ${
        small ? 'oms-btn--sm' : ''
      } ${className}`.trim()}
    >
      {children}
    </button>
  );
}

export function StoryLinkButton({
  href,
  children,
  variant = 'primary',
  full = false,
  small = false,
  className = '',
  testId,
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  full?: boolean;
  small?: boolean;
  className?: string;
  testId?: string;
}) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className={`oms-btn oms-btn--${variant} ${full ? 'oms-btn--full' : ''} ${
        small ? 'oms-btn--sm' : ''
      } ${className}`.trim()}
    >
      {children}
    </Link>
  );
}

export function StoryInput({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  required,
  disabled,
  helpText,
  id,
  name,
  min,
  max,
  step,
  inputMode,
  allowReveal = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'password' | 'number' | 'search';
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  helpText?: string;
  id?: string;
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  inputMode?: 'text' | 'numeric' | 'decimal' | 'search';
  allowReveal?: boolean;
}) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [revealed, setRevealed] = useState(false);
  const effectiveType = type === 'password' && allowReveal && revealed ? 'text' : type;

  return (
    <div className="oms-field">
      <label className="oms-label" htmlFor={fieldId}>
        {label}
      </label>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <input
          id={fieldId}
          name={name}
          className="oms-input"
          type={effectiveType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          inputMode={inputMode}
          style={allowReveal && type === 'password' ? { paddingRight: '72px' } : undefined}
        />
        {allowReveal && type === 'password' ? (
          <button
            type="button"
            className="oms-btn oms-btn--ghost oms-btn--sm"
            onClick={() => setRevealed((r) => !r)}
            aria-label={revealed ? `Hide ${label}` : `Show ${label}`}
            style={{
              position: 'absolute',
              right: '4px',
              minHeight: '38px',
              padding: '4px 8px',
              fontSize: '0.82rem',
            }}
          >
            {revealed ? 'Hide' : 'Show'}
          </button>
        ) : null}
      </div>
      {helpText ? <span className="oms-help">{helpText}</span> : null}
    </div>
  );
}

export function StorySwitch({
  label,
  checked,
  onChange,
  disabled = false,
  helpText,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  helpText?: string;
}) {
  const switchId = useId();
  return (
    <div style={{ display: 'grid', gap: '4px' }}>
      <div className="oms-switch-row">
        <label htmlFor={switchId} className="oms-label" style={{ cursor: 'pointer', flex: 1 }}>
          {label}
        </label>
        <button
          id={switchId}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled}
          className="oms-switch"
          onClick={() => onChange(!checked)}
        >
          <span className="oms-switch-thumb" />
          <span className="sr-only">{checked ? 'On' : 'Off'}</span>
        </button>
      </div>
      {helpText ? <span className="oms-help">{helpText}</span> : null}
    </div>
  );
}

export function ConfirmModal({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel = 'Cancel',
  confirmVariant = 'primary',
  busy = false,
  onConfirm,
  onCancel,
  children,
}: {
  open: boolean;
  title: string;
  body?: string;
  confirmLabel: string;
  cancelLabel?: string;
  confirmVariant?: ButtonVariant;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, busy, onCancel]);

  if (!open) return null;

  return (
    <div
      className="oms-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="oms-confirm-modal-title"
    >
      <div className="oms-modal">
        <ArchFrame soft>
          <div style={{ display: 'grid', gap: '14px', textAlign: 'center' }}>
            <h2 id="oms-confirm-modal-title" style={{ fontSize: '1.35rem' }}>
              {title}
            </h2>
            {body ? <p style={{ color: 'var(--oms-ink-soft)' }}>{body}</p> : null}
            {children}
            <div style={{ display: 'grid', gap: '10px', marginTop: '4px' }}>
              <StoryButton
                variant={confirmVariant}
                full
                disabled={busy}
                onClick={onConfirm}
              >
                {busy ? 'Saving...' : confirmLabel}
              </StoryButton>
              <StoryButton variant="secondary" full disabled={busy} onClick={onCancel}>
                {cancelLabel}
              </StoryButton>
            </div>
          </div>
        </ArchFrame>
      </div>
    </div>
  );
}

export function LoadingParchment({ label = 'Opening the storybook...' }: { label?: string }) {
  return (
    <div style={{ maxWidth: '460px', margin: '32px auto' }} role="status" aria-live="polite">
      <ArchFrame soft>
        <div style={{ textAlign: 'center', padding: '18px 8px', display: 'grid', gap: '10px' }}>
          <div style={{ margin: '0 auto' }}>
            <BrassStarIcon size={28} />
          </div>
          <p style={{ fontWeight: 700 }}>{label}</p>
        </div>
      </ArchFrame>
    </div>
  );
}
