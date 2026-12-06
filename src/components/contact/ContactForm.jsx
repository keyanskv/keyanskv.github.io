import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Info } from 'lucide-react';
import { personal } from '../../data/portfolio';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '', // Honeypot field
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const validate = (data) => {
    const errs = {};
    const nameTrimmed = data.name.trim();
    if (!nameTrimmed) {
      errs.name = 'Full name is required.';
    } else if (nameTrimmed.length < 2) {
      errs.name = 'Full name must be at least 2 characters.';
    }

    const emailTrimmed = data.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed) {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(emailTrimmed)) {
      errs.email = 'Please enter a valid email address.';
    }

    const subjectTrimmed = data.subject.trim();
    if (!subjectTrimmed) {
      errs.subject = 'Subject is required.';
    } else if (subjectTrimmed.length < 3) {
      errs.subject = 'Subject must be at least 3 characters.';
    }

    const messageTrimmed = data.message.trim();
    if (!messageTrimmed) {
      errs.message = 'Message is required.';
    } else if (messageTrimmed.length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    } else if (messageTrimmed.length > 2000) {
      errs.message = 'Message cannot exceed 2000 characters.';
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    if (touched[name]) {
      const fieldErrors = validate(updated);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name],
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldErrors = validate(formData);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldErrors[name],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check honeypot
    if (formData._gotcha) {
      // Spam submission silently blocked
      setStatus('success');
      return;
    }

    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Check if endpoint is configured
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes('your_form_id')) {
      setStatus('error');
      setErrorMessage(
        'The contact form endpoint is not yet configured. Please reach out directly to Keyan via email.'
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          _gotcha: '',
        });
        setTouched({});
        setErrors({});
      } else {
        const result = await response.json().catch(() => null);
        setStatus('error');
        setErrorMessage(
          result?.error ||
          result?.errors?.map((err) => err.message).join(', ') ||
          'Failed to send message. Please verify your details or try again.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error occurred. Please check your internet connection or email directly.'
      );
    }
  };

  return (
    <div className="contact-form-container">
      <div className="contact-form-header">
        <h3 className="contact-form-title">Send a Message</h3>
        <p className="contact-form-subtitle">
          Have an inquiry, project idea, or collaboration in mind? Fill out the form below.
        </p>
      </div>

      {status === 'success' && (
        <div className="form-status form-status--success" role="alert">
          <CheckCircle2 className="form-status__icon" size={22} aria-hidden="true" />
          <div className="form-status__content">
            <h4 className="form-status__title">Message Sent Successfully!</h4>
            <p className="form-status__text">
              Thank you for reaching out. I will get back to you as soon as possible.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm form-status__btn"
              onClick={() => setStatus('idle')}
            >
              Send Another Message
            </button>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="form-status form-status--error" role="alert">
          <AlertCircle className="form-status__icon" size={22} aria-hidden="true" />
          <div className="form-status__content">
            <h4 className="form-status__title">Submission Notice</h4>
            <p className="form-status__text">{errorMessage}</p>
            <p className="form-status__fallback">
              Direct email:{' '}
              <a href={`mailto:${personal.emailPrimary}`} className="form-status__link">
                {personal.emailPrimary}
              </a>
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm form-status__btn"
              onClick={() => setStatus('idle')}
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {(!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes('your_form_id')) && status !== 'error' && (
        <div className="form-notice" role="note">
          {/* <Info size={18} className="form-notice__icon" aria-hidden="true" />
          <p className="form-notice__text">
            Form backend endpoint is running in preview mode. You can also send an email directly to{' '}
            <a href={`mailto:${personal.emailPrimary}`} className="form-notice__link">
              {personal.emailPrimary}
            </a>.
          </p> */}
          <p>
            Contact Me
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="contact-form"
        noValidate
        aria-label="Contact form"
      >
        {/* Honeypot field for anti-spam (hidden from users) */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <label htmlFor="contact-gotcha">Do not fill this out</label>
          <input
            id="contact-gotcha"
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={formData._gotcha}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">
              Full Name <span className="form-required" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              className={`form-input${errors.name && touched.name ? ' form-input--error' : ''}`}
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.name && touched.name)}
              aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
              disabled={status === 'submitting'}
            />
            {errors.name && touched.name && (
              <span id="name-error" className="form-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">
              Email Address <span className="form-required" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              className={`form-input${errors.email && touched.email ? ' form-input--error' : ''}`}
              placeholder="e.g. john@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.email && touched.email)}
              aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
              disabled={status === 'submitting'}
            />
            {errors.email && touched.email && (
              <span id="email-error" className="form-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-subject" className="form-label">
            Subject <span className="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            className={`form-input${errors.subject && touched.subject ? ' form-input--error' : ''}`}
            placeholder="e.g. Project Discussion or Collaboration"
            value={formData.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.subject && touched.subject)}
            aria-describedby={errors.subject && touched.subject ? 'subject-error' : undefined}
            disabled={status === 'submitting'}
          />
          {errors.subject && touched.subject && (
            <span id="subject-error" className="form-error" role="alert">
              {errors.subject}
            </span>
          )}
        </div>

        <div className="form-group">
          <div className="form-label-row">
            <label htmlFor="contact-message" className="form-label">
              Message <span className="form-required" aria-hidden="true">*</span>
            </label>
            <span className="form-character-count" aria-live="polite">
              {formData.message.length} / 2000
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            className={`form-textarea${errors.message && touched.message ? ' form-input--error' : ''}`}
            placeholder="Write your message here (min. 10 characters)..."
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message && touched.message)}
            aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
            disabled={status === 'submitting'}
          />
          {errors.message && touched.message && (
            <span id="message-error" className="form-error" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary form-submit-btn"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="form-spinner" size={18} aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}