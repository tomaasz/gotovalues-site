'use client';

import { startTransition, useEffect, useState } from 'react';

import {
  clearLastSelectedPackageId,
  getLastSelectedPackageId,
  PACKAGE_SELECT_EVENT,
} from '@/components/package-select-link';
import { siteContent } from '@/content/site';
import { trackEvent } from '@/lib/analytics';
import { logger } from '@/lib/logger';

export type ContactFormProps = {
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  showPackageSelect?: boolean;
  initialPackageId?: string;
};

function resolvePackageOptionValue(packageId?: string | null): string {
  if (!packageId) return '';
  const match = siteContent.packages.items.find((item) => item.id === packageId);
  return match ? `${match.name} (${match.price})` : '';
}

const initialState = {
  status: 'idle' as 'idle' | 'success' | 'error',
  message: '',
};

const DEFAULT_MESSAGE_LABEL = 'W czym mogę pomóc';
const DEFAULT_MESSAGE_PLACEHOLDER =
  'Napisz własnymi słowami, w czym pomóc — np. ręczne przepisywanie danych, raporty w Excelu lub Power BI, prosty program w przeglądarce, konfiguracja komputera, serwera albo poczty.';
const DEFAULT_SUBMIT_LABEL = 'Wyślij wiadomość';

export function ContactForm({
  messageLabel = DEFAULT_MESSAGE_LABEL,
  messagePlaceholder = DEFAULT_MESSAGE_PLACEHOLDER,
  submitLabel = DEFAULT_SUBMIT_LABEL,
  showPackageSelect = false,
  initialPackageId,
}: ContactFormProps) {
  const [state, setState] = useState(initialState);
  const [pending, setPending] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(() =>
    resolvePackageOptionValue(initialPackageId ?? getLastSelectedPackageId()),
  );
  const [packageHighlighted, setPackageHighlighted] = useState(false);

  useEffect(() => {
    if (!showPackageSelect) return;

    const initialFromParam =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('pakiet')
        : null;
    const candidate = initialPackageId ?? getLastSelectedPackageId() ?? initialFromParam;
    const resolved = resolvePackageOptionValue(candidate);
    if (resolved) {
      setSelectedPackage(resolved);
      clearLastSelectedPackageId();
    }

    let highlightTimer: number | undefined;
    const onSelectPackage = (event: Event) => {
      const detail = (event as CustomEvent<{ packageId?: string }>).detail;
      const nextValue = resolvePackageOptionValue(detail?.packageId);
      if (!nextValue) return;
      setSelectedPackage(nextValue);
      clearLastSelectedPackageId();
      setPackageHighlighted(true);
      window.clearTimeout(highlightTimer);
      highlightTimer = window.setTimeout(() => setPackageHighlighted(false), 1200);
    };

    window.addEventListener(PACKAGE_SELECT_EVENT, onSelectPackage);
    return () => {
      window.removeEventListener(PACKAGE_SELECT_EVENT, onSelectPackage);
      window.clearTimeout(highlightTimer);
    };
  }, [initialPackageId, showPackageSelect]);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setState(initialState);

    // honeypot check
    const honeypot = String(formData.get('bot_field') ?? '');
    if (honeypot.length > 0) {
      // Silently fail for bots
      setState({ status: 'error', message: 'Wystąpił problem podczas wysyłki formularza.' });
      setPending(false);
      return;
    }

    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      company: String(formData.get('company') ?? ''),
      ...(showPackageSelect
        ? { package: String(formData.get('package') ?? '') }
        : {}),
      message: String(formData.get('message') ?? ''),
      // Sentinel: Pass the honeypot field to the server so it can be securely validated by the Zod schema.
      bot_field: String(formData.get('bot_field') ?? ''),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let result: { message?: string; issues?: { fieldErrors?: Record<string, string[]>; formErrors?: string[] } } = {};
      try {
        result = await response.json();
      } catch (e) {
        logger.error('Błąd parsowania odpowiedzi z serwera', { error: e instanceof Error ? e.message : String(e) });
        throw new Error('Nie udało się wysłać formularza.');
      }

      if (!response.ok) {
        const errorMsg = result?.message || 'Nie udało się wysłać formularza.';
        const formErrors = result?.issues?.formErrors?.join(' ') || '';
        const fieldErrors = Object.values(result?.issues?.fieldErrors || {}).flat().join(' ');
        const details = [formErrors, fieldErrors].filter(Boolean).join(' ');
        throw new Error(details ? `${errorMsg} Szczegóły: ${details}` : errorMsg);
      }

      trackEvent('contact_form_submitted', { status: 'success' });
      startTransition(() => {
        setState({
          status: 'success',
          message: result?.message || 'Dziękuję. Przeczytam opis i wrócę z odpowiedzią w dni robocze.',
        });
      });
    } catch (error) {
      trackEvent('contact_form_submitted', { status: 'error' });
      startTransition(() => {
        setState({
          status: 'error',
          message:
            error instanceof Error ? error.message : 'Wystąpił problem podczas wysyłki formularza.',
        });
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="contact-form"
      action={async (formData) => {
        await handleSubmit(formData);
      }}
    >
      <div style={{ display: 'none' }} aria-hidden="true">
        <label htmlFor="bot_field">Do not fill this out if you are human:</label>
        <input id="bot_field" name="bot_field" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field-grid">
        <div className="field">
          <label htmlFor="name-input">
            Imię{' '}
            <span className="required-indicator" aria-hidden="true">
              *
            </span>
          </label>
          <input id="name-input" name="name" type="text" placeholder="Jan" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email-input">
            E-mail{' '}
            <span className="required-indicator" aria-hidden="true">
              *
            </span>
          </label>
          <input id="email-input" name="email" type="email" placeholder="jan@firma.pl" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="company-input">
            Firma <span className="optional-indicator">(opcjonalnie)</span>
          </label>
          <input
            id="company-input"
            name="company"
            type="text"
            placeholder="Nazwa firmy (jeśli dotyczy)"
            autoComplete="organization"
          />
        </div>
      </div>

      {showPackageSelect ? (
        <div className={`field${packageHighlighted ? ' field-select-highlighted' : ''}`}>
          <label htmlFor="package-input">
            Pakiet <span className="optional-indicator">(opcjonalnie)</span>
          </label>
          <select
            id="package-input"
            name="package"
            value={selectedPackage}
            onChange={(event) => setSelectedPackage(event.target.value)}
          >
            <option value="">Nie wiem jeszcze — doradź mi</option>
            {siteContent.packages.items.map((item) => (
              <option key={item.id} value={`${item.name} (${item.price})`}>
                {item.name} — {item.price}
              </option>
            ))}
            <option value="Inny temat">Inny temat</option>
          </select>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="message-input">
          {messageLabel}{' '}
          <span className="required-indicator" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="message-input"
          name="message"
          rows={6}
          placeholder={messagePlaceholder}
          required
        />
      </div>

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={pending}>
          {pending ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 mr-2 animate-spin"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Wysyłanie…
            </>
          ) : (
            submitLabel
          )}
        </button>
        <p className="helper-text">
          Wystarczy kilka zdań. Wiadomość trafia bezpośrednio do mnie.
        </p>
      </div>

      <div role="status" aria-live="polite" aria-atomic="true">
        {state.status !== 'idle' ? (
          <p className={`form-feedback form-feedback-${state.status}`}>{state.message}</p>
        ) : null}
      </div>
    </form>
  );
}
