import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactSchema, CONTACT_TOPICS, FOOD_SUPPORT_ISSUES } from "@/data/contact";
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

type ContactFormState = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  topic: typeof CONTACT_TOPICS[number];
  supportIssue: string;
  orderReference: string;
};

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_FORM: ContactFormState = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  topic: "General enquiry",
  supportIssue: "",
  orderReference: "",
};

function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedTopic, setSubmittedTopic] = useState<string>("General enquiry");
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
    setSubmittedTopic(parsed.data.topic);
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
              <p className="font-medium">{submittedTopic} demonstration recorded, {submittedName}.</p>
              <p className="mt-1 text-xs text-muted-foreground">
                This is a frontend-only prototype form; no real email has been sent to a café.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="contact-topic" className="block text-sm font-medium text-foreground">Enquiry Type</label>
            <select id="contact-topic" value={form.topic} onChange={(e) => { const topic = CONTACT_TOPICS.find((value) => value === e.target.value); if (topic) setForm((f) => ({ ...f, topic })); }} className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground">
              {CONTACT_TOPICS.map((topic) => <option key={topic}>{topic}</option>)}
            </select>
          </div>
          {form.topic === CONTACT_TOPICS[1] && <>
            <div>
              <label htmlFor="support-issue" className="block text-sm font-medium text-foreground">Food-related Issue <span className="text-destructive">*</span></label>
              <select id="support-issue" required value={form.supportIssue} onChange={(e) => setForm((f) => ({ ...f, supportIssue: e.target.value }))} className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground">
                <option value="">Choose an issue</option>
                {FOOD_SUPPORT_ISSUES.map((issue) => <option key={issue}>{issue}</option>)}
              </select>
              {errors.supportIssue && <p className="mt-1.5 text-xs text-destructive">{errors.supportIssue}</p>}
            </div>
            <div>
              <label htmlFor="order-reference" className="block text-sm font-medium text-foreground">Order Reference <span className="text-xs text-muted-foreground">(optional)</span></label>
              <input id="order-reference" value={form.orderReference} onChange={(e) => setForm((f) => ({ ...f, orderReference: e.target.value }))} placeholder="Order number or enquiry reference" className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground" />
              {errors.orderReference && <p className="mt-1.5 text-xs text-destructive">{errors.orderReference}</p>}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-2">For allergy or food-safety concerns, stop consuming the affected food. Seek medical care for symptoms; this demonstration form is not monitored for emergencies.</p>
          </>}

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
            <Button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-espresso"
            >
              Submit Demonstration Enquiry
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}