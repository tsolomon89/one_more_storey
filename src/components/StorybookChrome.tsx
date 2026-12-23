'use client';

import React, { useEffect, useId, useState } from 'react';
import Link from 'next/link';

function useSvgIdPrefix(tag: string): string {
  const raw = useId();
  return `oms-${tag}-${raw.replace(/[^a-zA-Z0-9_-]/g, '') || '0'}`;
}

export function BrassStarIcon({ size = 18 }: { size?: number }) {
  const uid = useSvgIdPrefix('star');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9C4" />
          <stop offset="38%" stopColor="#F8D258" />
          <stop offset="78%" stopColor="#D49422" />
          <stop offset="100%" stopColor="#945C10" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.1l2.85 5.85 6.45.88-4.7 4.52 1.16 6.4L12 16.65l-5.76 3.1 1.16-6.4L2.7 8.83l6.45-.88L12 2.1z"
        fill={`url(#${uid}-g)`}
        stroke="#62390E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Sunlit upper-left bevel facet & warm centre catchlight */}
      <path
        d="M12 3.8l1.95 4.25 4.55.62-3.35 3.18L12 11.9z"
        fill="#FFFCE2"
        opacity="0.62"
      />
      <path
        d="M12 11.9l-3.25 3.15.65-3.95-2.85-2.65 3.9-.55L12 3.8z"
        fill="#FFF4AE"
        opacity="0.34"
      />
      <circle cx="11.2" cy="9.6" r="1.15" fill="#FFFFFF" opacity="0.72" />
    </svg>
  );
}

export function LeafSprig({ flip = false }: { flip?: boolean }) {
  const uid = useSvgIdPrefix('sprig');
  return (
    <svg
      width="30"
      height="16"
      viewBox="0 0 30 16"
      aria-hidden="true"
      focusable="false"
      style={{
        flexShrink: 0,
        transform: flip ? 'scaleX(-1)' : undefined,
        display: 'inline-block',
      }}
    >
      <defs>
        <linearGradient id={`${uid}-lf1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A6C874" />
          <stop offset="100%" stopColor="#5D843B" />
        </linearGradient>
        <linearGradient id={`${uid}-lf2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8DB65C" />
          <stop offset="100%" stopColor="#4A6F30" />
        </linearGradient>
      </defs>
      {/* Gracefully arching hand-drawn botanical stem */}
      <path
        d="M1.8 12.6 C8.5 11.6, 17.5 8.4, 27.5 3.4"
        fill="none"
        stroke="#466530"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      {/* Five alternating slender pointed watercolour sage leaves */}
      <path
        d="M6.2 11.2 C4.2 6.8, 8.8 4.2, 12.4 8.2 C10.4 10.2, 8.2 11.2, 6.2 11.2 Z"
        fill={`url(#${uid}-lf1)`}
        stroke="#365224"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d="M13.2 8.4 C12.4 3.8, 17.4 2.0, 20.4 5.8 C18.2 7.8, 15.6 8.8, 13.2 8.4 Z"
        fill={`url(#${uid}-lf2)`}
        stroke="#365224"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d="M20.6 5.6 C21.2 1.8, 25.8 1.2, 28.2 3.4 C26.2 5.4, 23.2 6.2, 20.6 5.6 Z"
        fill={`url(#${uid}-lf1)`}
        stroke="#365224"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M10.4 11.2 C12.2 14.8, 17.2 14.8, 18.6 10.4 C16.0 9.8, 12.8 10.2, 10.4 11.2 Z"
        fill={`url(#${uid}-lf2)`}
        stroke="#365224"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d="M18.2 8.4 C20.4 11.6, 24.8 11.4, 25.6 7.4 C23.2 7.0, 20.4 7.4, 18.2 8.4 Z"
        fill={`url(#${uid}-lf1)`}
        stroke="#365224"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Delicate golden bud accent */}
      <circle cx="27.8" cy="3.1" r="1.45" fill="#FCE27C" stroke="#7A4C18" strokeWidth="0.7" />
    </svg>
  );
}

export function BrassKeyIcon({ size = 22 }: { size?: number }) {
  const uid = useSvgIdPrefix('key');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 22"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, display: 'inline-block' }}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7BC" />
          <stop offset="42%" stopColor="#F4C750" />
          <stop offset="84%" stopColor="#C8881C" />
          <stop offset="100%" stopColor="#8A5210" />
        </linearGradient>
      </defs>
      {/* Ornate storybook trefoil/clover bow matching Boards 01, 03, 05 & 07 */}
      <g stroke="#62390E" strokeWidth="1.6" strokeLinejoin="round">
        <circle cx="8.4" cy="6.6" r="4.1" fill={`url(#${uid}-g)`} />
        <circle cx="8.4" cy="15.4" r="4.1" fill={`url(#${uid}-g)`} />
        <circle cx="4.8" cy="11.0" r="3.9" fill={`url(#${uid}-g)`} />
      </g>
      {/* Seamless inner trefoil body fill & cream center cutout */}
      <circle cx="8.4" cy="6.6" r="3.3" fill={`url(#${uid}-g)`} />
      <circle cx="8.4" cy="15.4" r="3.3" fill={`url(#${uid}-g)`} />
      <circle cx="5.2" cy="11.0" r="3.2" fill={`url(#${uid}-g)`} />
      <circle cx="8.6" cy="11.0" r="3.9" fill={`url(#${uid}-g)`} />
      <circle cx="8.0" cy="11.0" r="2.2" fill="#FDF5E6" stroke="#62390E" strokeWidth="1.2" />
      {/* Turned brass collar ring & stepped key blade */}
      <rect x="12.6" y="7.8" width="3.0" height="6.4" rx="1.3" fill={`url(#${uid}-g)`} stroke="#62390E" strokeWidth="1.3" />
      <path
        d="M15.4 9.2 H31.4 C32.2 9.2 32.5 9.8 32.5 10.6 C32.5 11.4 32.2 12.2 31.4 12.2 H29.5 V16.4 H26.8 V14.1 H25.2 V16.4 H22.4 V12.2 H15.4 Z"
        fill={`url(#${uid}-g)`}
        stroke="#62390E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Sunlit specular highlight along shaft & upper lobe */}
      <line x1="17.0" y1="10.4" x2="30.6" y2="10.4" stroke="#FFFCE2" strokeWidth="1.15" strokeLinecap="round" opacity="0.82" />
      <circle cx="7.8" cy="5.6" r="1.1" fill="#FFFCE2" opacity="0.72" />
    </svg>
  );
}

function RibbonCurl({ flip = false }: { flip?: boolean }) {
  const uid = useSvgIdPrefix('rib');
  return (
    <svg
      width="18"
      height="22"
      viewBox="0 0 18 22"
      aria-hidden="true"
      focusable="false"
      style={{
        flexShrink: 0,
        transform: flip ? 'scaleX(-1)' : undefined,
        display: 'inline-block',
      }}
    >
      <defs>
        <linearGradient id={`${uid}-p`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E1B8" />
          <stop offset="68%" stopColor="#DFBA7C" />
          <stop offset="100%" stopColor="#B88440" />
        </linearGradient>
      </defs>
      <path
        d="M17 4 L3 2 L7.5 11 L2 20 L17 17.5 Z"
        fill={`url(#${uid}-p)`}
        stroke="#8C5826"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M17 17.5 L12.5 19.8 L17 13.5 Z" fill="#9E682C" opacity="0.58" />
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
          <BrassStarIcon size={21} />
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
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          maxWidth: '100%',
        }}
      >
        <RibbonCurl />
        <div className="oms-ribbon" style={{ margin: '0 -4px', position: 'relative', zIndex: 1 }}>
          <LeafSprig />
          <Heading className="oms-ribbon-title">{title}</Heading>
          <LeafSprig flip />
        </div>
        <RibbonCurl flip />
      </div>
      {subtitle ? (
        <p className="oms-help" style={{ marginTop: '6px', fontSize: '0.92rem' }}>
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
