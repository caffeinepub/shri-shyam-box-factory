import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useInquiry } from "../context/InquiryContext";
import { usePlaceInquiry } from "../hooks/useQueries";

const PRODUCT_NAMES = [
  "Premium Assorted Box",
  "Kaju Katli Special",
  "Dry Fruits Hamper",
  "Mini Sweet Box",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  boxType: string;
  quantity: string;
  message: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  boxType: "",
  quantity: "1",
  message: "",
};

export function InquiryModal() {
  const { isOpen, defaultBoxType, closeInquiry } = useInquiry();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [success, setSuccess] = useState(false);
  const { mutate: placeInquiry, isPending } = usePlaceInquiry();

  // Sync defaultBoxType when modal opens
  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...prev, boxType: defaultBoxType }));
      setSuccess(false);
    }
  }, [isOpen, defaultBoxType]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.boxType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    placeInquiry(
      {
        name: form.name,
        phone: form.phone,
        email: form.email,
        boxType: form.boxType,
        quantity: BigInt(Number.parseInt(form.quantity, 10) || 1),
        message: form.message,
      },
      {
        onSuccess: () => {
          setSuccess(true);
          setForm(EMPTY_FORM);
          toast.success("Your inquiry has been received!");
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
            onClick={closeInquiry}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: stop propagation only */}
            <div
              className="relative w-full max-w-lg bg-card rounded-xl shadow-card-hover border border-border overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header accent */}
              <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />

              <div className="p-6 sm:p-8">
                {/* Close */}
                <button
                  type="button"
                  onClick={closeInquiry}
                  className="absolute top-5 right-5 p-1.5 rounded-md hover:bg-muted transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>

                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2
                        className="w-8 h-8 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="font-fraunces text-2xl font-bold text-foreground">
                      Thank You!
                    </h3>
                    <p className="font-outfit text-sm text-muted-foreground max-w-xs">
                      Your inquiry has been received. Our team will contact you
                      shortly to confirm your order.
                    </p>
                    <Button
                      variant="outline"
                      onClick={closeInquiry}
                      className="mt-2"
                    >
                      Close
                    </Button>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h2 className="font-fraunces text-2xl font-bold text-foreground">
                        Place an Enquiry
                      </h2>
                      <p className="font-outfit text-sm text-muted-foreground mt-1">
                        Fill in the details and we'll get back to you soon.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="name" className="font-outfit text-sm">
                            Name <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            required
                            autoComplete="name"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="phone"
                            className="font-outfit text-sm"
                          >
                            Phone <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            required
                            autoComplete="tel"
                            type="tel"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="font-outfit text-sm">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          type="email"
                          required
                          autoComplete="email"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="boxType"
                            className="font-outfit text-sm"
                          >
                            Box Type <span className="text-destructive">*</span>
                          </Label>
                          <Select
                            value={form.boxType}
                            onValueChange={(val) =>
                              setForm((prev) => ({ ...prev, boxType: val }))
                            }
                          >
                            <SelectTrigger id="boxType">
                              <SelectValue placeholder="Select a box" />
                            </SelectTrigger>
                            <SelectContent>
                              {PRODUCT_NAMES.map((name) => (
                                <SelectItem key={name} value={name}>
                                  {name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="quantity"
                            className="font-outfit text-sm"
                          >
                            Quantity
                          </Label>
                          <Input
                            id="quantity"
                            name="quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            type="number"
                            min="1"
                            placeholder="1"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="message"
                          className="font-outfit text-sm"
                        >
                          Message / Special Requests
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Any special packaging, customization, or occasion details..."
                          rows={3}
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
                          "Send Inquiry"
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
