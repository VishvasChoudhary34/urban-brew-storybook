import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { z } from "zod";
import { CAFE_INFO } from "@/data/cafe";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | THE URBAN BREW — Dehradun" },
      {
        name: "description",
        content:
          "Contact THE URBAN BREW on Rajpur Road, Dehradun. View fictional demonstration contact details, opening hours, and try our validated frontend contact form.",
      },
      { property: "og:title", content: "Contact Us | THE URBAN BREW" },
      {
        property: "og:description",
        content: "Fictional demonstration contact details and enquiry form for THE URBAN BREW.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  phone: z.string().trim().max(25, "Phone number is too long.").optional(),
  subject: z.string().trim().min(1, "Subject is required.").max(140, "Subject is too long."),
  message: z.string().trim().min(1, "Message is required.").max(1000, "Message is too long."),
});

type ContactFormState = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_FORM: ContactFormState = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactFormState | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      setSubmittedName(null);
      return;
    }
    setErrors({});
    setSubmittedName(parsed.data.fullName);
    setForm(INITIAL_FORM);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-caramel">
          Fictional Demonstration Information
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-foreground sm:text-5xl">
          Contact Us
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {CAFE_INFO.demoDetailsNotice}
        </p>
      </div>

      {/* Contact Information Cards */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-md border border-border bg-card p-6">
          <Mail className="h-5 w-5 text-caramel" />
          <h2 className="mt-3 font-serif text-xl font-medium text-foreground">Email (Demo)</h2>
          <p className="mt-1.5 text-sm font-medium text-primary">{CAFE_INFO.email}</p>
          <p className="mt-1 text-xs text-muted-foreground">Fictional project email address</p>
        </div>

        <div className="rounded-md border border-border bg-card p-6">
          <Phone className="h-5 w-5 text-caramel" />
          <h2 className="mt-3 font-serif text-xl font-medium text-foreground">Mobile (Demo)</h2>
          <p className="mt-1.5 text-sm font-medium text-primary">{CAFE_INFO.phone}</p>
          <p className="mt-1 text-xs text-muted-foreground">Fictional demonstration number</p>
        </div>

        <div className="rounded-md border border-border bg-card p-6">
          <Instagram className="h-5 w-5 text-caramel" />
          <h2 className="mt-3 font-serif text-xl font-medium text-foreground">Instagram (Demo)</h2>
          <p className="mt-1.5 text-sm font-medium text-primary">{CAFE_INFO.instagram}</p>
          <p className="mt-1 text-xs text-muted-foreground">Fictional social handle</p>
        </div>

        <div className="rounded-md border border-border bg-card p-6 sm:col-span-2 lg:col-span-2">
          <MapPin className="h-5 w-5 text-caramel" />
          <h2 className="mt-3 font-serif text-xl font-medium text-foreground">Location</h2>
          <p className="mt-1.5 text-sm font-medium text-primary">{CAFE_INFO.location}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Fictional neighbourhood concept for this Dehradun café prototype.
          </p>
        </div>

        <div className="rounded-md border border-border bg-card p-6">
          <Clock className="h-5 w-5 text-caramel" />
          <h2 className="mt-3 font-serif text-xl font-medium text-foreground">Opening Hours</h2>
          <p className="mt-1.5 text-sm font-medium text-primary">{CAFE_INFO.hours}</p>
          <p className="mt-1 text-xs text-muted-foreground">Demonstration schedule</p>
        </div>
      </div>

      {/* Frontend Demonstration Contact Form */}
      <section className="mt-14 rounded-md border border-border bg-card p-6 sm:p-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium text-foreground">Send a Message</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Frontend demonstration form — validates your inputs locally in the browser. No real
            email is transmitted or delivered to a café.
          </p>
        </div>

        {submittedName && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-md border border-caramel/50 bg-secondary p-4 text-sm text-foreground"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="font-medium">Demonstration submission recorded, {submittedName}.</p>
              <p className="mt-1 text-xs text-muted-foreground">
                This is a frontend-only prototype form; no real email has been sent to a café.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
              Full Name <span className="text-destructive">*</span>
            </label>
            <input
              id="contact-name"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-destructive">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
              Email Address <span className="text-destructive">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground">
              Phone Number <span className="text-xs text-muted-foreground">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="+91 00000 00000"
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            {errors.phone && <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground">
              Subject <span className="text-destructive">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              placeholder="General enquiry"
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            {errors.subject && <p className="mt-1.5 text-xs text-destructive">{errors.subject}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
              Message <span className="text-destructive">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Write your message..."
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-espresso"
            >
              Submit Demonstration Enquiry
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}