import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { usePlaceInquiry } from "../hooks/useQueries";

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@shrishyamboxfactory.com",
    href: "mailto:info@shrishyamboxfactory.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "123 Mithai Lane, Mathura, Uttar Pradesh - 281001",
    href: null,
  },
];

const MILESTONES = [
  { year: "1985", event: "Founded by Shri Radheshyam Agarwal in Mathura" },
  { year: "1998", event: "Expanded to 20+ varieties of handcrafted mithai" },
  { year: "2008", event: "Introduced premium gift box packaging" },
  { year: "2018", event: "Launched corporate gifting division" },
  { year: "2024", event: "Serving over 5,000 happy families every year" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.0, 0.0, 0.2, 1] },
  },
};

export default function AboutPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);
  const { mutate: placeInquiry, isPending } = usePlaceInquiry();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    placeInquiry(
      {
        name: form.name,
        phone: "",
        email: form.email,
        boxType: "General Inquiry",
        quantity: BigInt(1),
        message: form.message,
      },
      {
        onSuccess: () => {
          setSuccess(true);
          setForm({ name: "", email: "", message: "" });
          toast.success("Message sent successfully!");
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  };

  return (
    <div className="overflow-x-hidden">
      {/* Page Header */}
      <section className="bg-secondary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, oklch(0.75 0.18 65) 0, oklch(0.75 0.18 65) 1px, transparent 0, transparent 50%)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-xs font-outfit font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              Our Story
            </span>
            <h1 className="font-fraunces text-4xl sm:text-5xl font-bold text-secondary-foreground mb-3">
              About Us
            </h1>
            <p className="font-outfit text-secondary-foreground/70 max-w-md mx-auto">
              Four decades of sweetness from the heart of Mathura.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 pattern-bg">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-outfit font-semibold uppercase tracking-[0.2em] text-primary mb-3">
                Est. 1985
              </span>
              <h2 className="font-fraunces text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-snug">
                Sweetness Rooted in
                <br />
                <span className="text-primary">Tradition & Love</span>
              </h2>
              <div className="space-y-4 font-outfit text-muted-foreground leading-relaxed">
                <p>
                  Shri Shyam Box Factory was born in 1985 in the sacred city of
                  Mathura — the birthplace of Lord Krishna. Founded by Shri
                  Radheshyam Agarwal, our factory began as a small workshop
                  crafting traditional Indian sweets for local festivals and
                  celebrations.
                </p>
                <p>
                  Over four decades, we have stayed true to our roots. Every
                  sweet is made by hand, using time-honored recipes that have
                  been passed down through our family. We source only the
                  freshest ingredients — pure cow's ghee from local dairies,
                  premium cashews from Goa, saffron from Kashmir.
                </p>
                <p>
                  Today, Shri Shyam Box Factory is trusted by thousands of
                  families across Uttar Pradesh and beyond for weddings,
                  festivals, corporate gifting, and everyday celebrations. Our
                  gift boxes carry not just sweets, but a piece of our heritage.
                </p>
              </div>
            </motion.div>

            {/* Milestones Timeline */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={containerVariants}
              className="relative"
            >
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-6 pl-10">
                {MILESTONES.map(({ year, event }) => (
                  <motion.div
                    key={year}
                    variants={itemVariants}
                    className="relative"
                  >
                    <div className="absolute -left-[2.1rem] top-1 w-3 h-3 rounded-full bg-primary border-2 border-card" />
                    <div className="bg-card rounded-lg px-4 py-3 border border-border shadow-xs">
                      <span className="font-fraunces text-sm font-bold text-primary block mb-0.5">
                        {year}
                      </span>
                      <p className="font-outfit text-sm text-foreground">
                        {event}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-xs font-outfit font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              Reach Out
            </span>
            <h2 className="font-fraunces text-3xl sm:text-4xl font-bold text-secondary-foreground">
              Contact Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-4xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-fraunces text-xl font-bold text-secondary-foreground mb-6">
                Get in Touch
              </h3>
              <div className="space-y-5">
                {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon
                        className="w-5 h-5 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p className="font-outfit text-xs text-secondary-foreground/50 uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="font-outfit text-secondary-foreground hover:text-primary transition-colors text-sm"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="font-outfit text-secondary-foreground text-sm">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hours */}
              <div className="mt-8 p-4 rounded-xl bg-secondary-foreground/5 border border-secondary-foreground/10">
                <p className="font-outfit text-xs font-semibold uppercase tracking-wider text-secondary-foreground/50 mb-2">
                  Business Hours
                </p>
                <p className="font-outfit text-sm text-secondary-foreground">
                  Monday – Saturday: 9:00 AM – 8:00 PM
                </p>
                <p className="font-outfit text-sm text-secondary-foreground">
                  Sunday: 10:00 AM – 6:00 PM
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
                <div className="p-6">
                  <h3 className="font-fraunces text-xl font-bold text-foreground mb-1">
                    Send a Message
                  </h3>
                  <p className="font-outfit text-sm text-muted-foreground mb-6">
                    We respond within 24 hours.
                  </p>

                  {success ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-8 text-center gap-3"
                    >
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2
                          className="w-7 h-7 text-primary"
                          strokeWidth={1.5}
                        />
                      </div>
                      <h4 className="font-fraunces text-xl font-bold text-foreground">
                        Message Sent!
                      </h4>
                      <p className="font-outfit text-sm text-muted-foreground">
                        Thank you for reaching out. We'll be in touch soon.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSuccess(false)}
                      >
                        Send Another
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-name"
                          className="font-outfit text-sm"
                        >
                          Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          autoComplete="name"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-email"
                          className="font-outfit text-sm"
                        >
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="contact-email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          type="email"
                          required
                          autoComplete="email"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="contact-message"
                          className="font-outfit text-sm"
                        >
                          Message <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                          id="contact-message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="How can we help you?"
                          rows={4}
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-outfit font-semibold"
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
