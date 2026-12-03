import { useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { getAttribution } from './attribution';
import styles from './ContactForm.module.css';

const crmUrl = import.meta.env.VITE_CRM_INTAKE_URL || 'https://app.cognisync.us';
const genericError = 'An error occurred. Please try again later.';

const ContactForm = () => {
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const requestInFlight = useRef(false);
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState(''); // 'success' or 'error'

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (requestInFlight.current) return;

    requestInFlight.current = true;
    setSubmitting(true);
    setSubmissionMessage('');

    const form = event.currentTarget;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let message = genericError;
    let success = false;

    try {
      const formData = new FormData(form);
      const response = await fetch(`${crmUrl.replace(/\/+$/, '')}/api/inquiries/public`, {
        method: 'POST',
        credentials: 'omit',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          contact_name: formData.get('fullName'),
          business_email: formData.get('email'),
          business_name: '',
          subject: formData.get('subject'),
          message: formData.get('help'),
          website: formData.get('website'),
          started_at: startedAt,
          attribution: getAttribution(),
        }),
      });

      switch (response.status) {
        case 200:
        case 201:
          success = true;
          message = 'Form submitted successfully.';
          break;
        case 422: {
          const validation = await response.json();
          if (typeof validation?.error === 'string' && validation.error.trim()) {
            message = validation.error;
          } else if (typeof validation?.message === 'string' && validation.message.trim()) {
            message = validation.message;
          }
          break;
        }
        case 429:
          message = 'Too many submissions — please try again shortly.';
          break;
        case 413:
          message = 'Your message is too long.';
          break;
      }
    } catch {
      // Keep the generic message for network failures, timeouts, and malformed validation responses.
    } finally {
      clearTimeout(timeout);
      requestInFlight.current = false;
      setSubmitting(false);
    }

    setToastType(success ? 'success' : 'error');
    setSubmissionMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);

    if (success) {
      form.reset();
      track('contact_submitted');
    }
  };

  return (
    <section className={styles.formWhole} id="contact">
      <div className={styles.sectionHeader}>
        <span className={styles.sectionTag}>Get in Touch</span>
        <h2 className={styles.sectionTitle}>Let's Automate Your Growth</h2>
        <p className={styles.sectionDescription}>Tell us about your data challenges. We'll create a custom automation solution tailored to your needs.</p>
      </div>

      <div className={styles.contactForm}>
        <form onSubmit={handleSubmit} className={styles.contactGrid}>
          <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className={styles.formGroupRow}>
            <div className={styles.formGroup}>
              <label htmlFor="fullName">Full Name *</label>
              <input type="text" id="fullName" name="fullName" placeholder="John Doe" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address *</label>
              <input type="email" id="email" name="email" placeholder="john@company.com" required />
            </div>
          </div>

          <div className={styles.formGroupRow}>
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="subject">Subject *</label>
              <input type="text" id="subject" name="subject" placeholder="Project Type (e.g., Data Cleaning, API Integration)" required />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="help">How Can We Help You? *</label>
            <textarea id="help" name="help" rows="4" placeholder="Describe your data automation challenge..." required></textarea>
          </div>

          <div className={styles.formSubmitWrap}>
            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
          <p className={styles.consentNotice}>
            By submitting this form, you agree that CogniSync may contact you regarding your inquiry.
          </p>
        </form>
        {showToast && (
          <div className={`${styles.toast} ${styles[toastType]}`}>
            {submissionMessage}
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
