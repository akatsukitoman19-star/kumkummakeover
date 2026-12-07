import { useState, useEffect, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../data/siteContent';

interface ContactProps {
  selectedService: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
}

export function Contact({ selectedService }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || SERVICES[0].title);
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Please choose a makeup service.';
    }
    if (!date.trim()) {
      nextErrors.date = 'Please select your event date.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedWhatsAppUrl(null);
      return;
    }

    const lines = [
      `Hello ${BUSINESS_INFO.name}, I would like to enquire about a makeup appointment.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${service}`,
      `Event Date: ${date}`,
    ];
    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedWhatsAppUrl(url);

    // Open WhatsApp cleanly via anchor navigation without window.open/alert
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="bg-[#080808] py-16 sm:py-24 border-b border-[#D6B45C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs tracking-[0.22em] uppercase text-[#D6B45C] mb-3">
            Appointments &amp; Enquiries
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F2E6] leading-tight">
            Let&apos;s Create Your{' '}
            <span className="italic font-normal gold-gradient-text">Perfect Look</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Verified Contact Details & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 bg-[#111010] border border-[#D6B45C]/25 rounded-[2px] space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#F8F2E6]">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-sm text-[#B8B1A5] mt-1">{BUSINESS_INFO.tagline}</p>
              </div>

              <div className="gold-divider" aria-hidden="true" />

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#D6B45C] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#B8B1A5]">Location</dt>
                    <dd className="text-[#F8F2E6] mt-0.5">{BUSINESS_INFO.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#D6B45C] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#B8B1A5]">Phone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-[#F8F2E6] hover:text-[#D6B45C] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram
                    className="w-4 h-4 text-[#D6B45C] mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#B8B1A5]">Instagram</dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_INFO.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F8F2E6] hover:text-[#D6B45C] transition-colors"
                      >
                        {BUSINESS_INFO.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 border border-[#D6B45C]/40 text-[#F8F2E6] text-xs font-semibold tracking-wider uppercase hover:border-[#D6B45C] hover:text-[#E9D18A] transition-colors rounded-[2px] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#D6B45C]" strokeWidth={1.75} aria-hidden="true" />
                  Call Now
                </a>

                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 bg-[#D6B45C] text-[#080808] text-xs font-semibold tracking-wider uppercase hover:bg-[#E9D18A] transition-colors rounded-[2px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  WhatsApp Now
                </a>

                <a
                  href={BUSINESS_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 border border-[#D6B45C]/40 text-[#F8F2E6] text-xs font-semibold tracking-wider uppercase hover:border-[#D6B45C] hover:text-[#E9D18A] transition-colors rounded-[2px] whitespace-nowrap"
                >
                  <Instagram
                    className="w-4 h-4 text-[#D6B45C]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  Instagram DM
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-7 sm:p-8 bg-[#111010] border border-[#D6B45C]/25 rounded-[2px] space-y-5"
            >
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#F8F2E6]">
                  Send a Booking Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B1A5] mt-1">
                  Your enquiry will be sent directly through WhatsApp with your details
                  pre-filled. Availability is confirmed upon reply.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs tracking-wider uppercase text-[#E9D18A] mb-2"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="customer-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#080808] border border-[#D6B45C]/30 text-sm text-[#F8F2E6] placeholder:text-[#B8B1A5]/50 focus:border-[#D6B45C] rounded-[2px]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E9D18A]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs tracking-wider uppercase text-[#E9D18A] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#080808] border border-[#D6B45C]/30 text-sm text-[#F8F2E6] placeholder:text-[#B8B1A5]/50 focus:border-[#D6B45C] rounded-[2px]"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E9D18A]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="makeup-service"
                    className="block text-xs tracking-wider uppercase text-[#E9D18A] mb-2"
                  >
                    Makeup Service Required *
                  </label>
                  <select
                    id="makeup-service"
                    name="service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#080808] border border-[#D6B45C]/30 text-sm text-[#F8F2E6] focus:border-[#D6B45C] rounded-[2px]"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title} className="bg-[#111010]">
                        {item.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E9D18A]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="event-date"
                    className="block text-xs tracking-wider uppercase text-[#E9D18A] mb-2"
                  >
                    Event Date *
                  </label>
                  <input
                    id="event-date"
                    name="date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#080808] border border-[#D6B45C]/30 text-sm text-[#F8F2E6] focus:border-[#D6B45C] rounded-[2px] [color-scheme:dark]"
                  />
                  {errors.date && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#E9D18A]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs tracking-wider uppercase text-[#E9D18A] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your venue area in Lucknow, timing, or whether you need home service..."
                  className="w-full px-3.5 py-2.5 bg-[#080808] border border-[#D6B45C]/30 text-sm text-[#F8F2E6] placeholder:text-[#B8B1A5]/50 focus:border-[#D6B45C] rounded-[2px]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#D6B45C] text-[#080808] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#E9D18A] transition-colors duration-200 rounded-[2px] whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  Continue to WhatsApp
                </button>

                <p className="text-xs text-[#B8B1A5]">
                  Opens WhatsApp chat with {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>

              {preparedWhatsAppUrl && (
                <div
                  role="status"
                  className="p-4 bg-[#080808] border border-[#D6B45C]/50 rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F2E6]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#D6B45C] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Your WhatsApp enquiry is ready. If WhatsApp did not open automatically, click
                      the button to send your details.
                    </span>
                  </div>
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 border border-[#D6B45C] text-[#E9D18A] text-xs font-semibold tracking-wider uppercase hover:bg-[#D6B45C] hover:text-[#080808] transition-colors rounded-[2px] whitespace-nowrap shrink-0"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
