import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Gift,
  Leaf,
  Package,
  Sparkles,
  Star,
} from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useInquiry } from "../context/InquiryContext";

const FEATURED_PRODUCTS = [
  {
    name: "Premium Assorted Box",
    category: "Assorted",
    price: 599,
    image: "/assets/generated/product-premium-box.dim_600x600.jpg",
    tagline: "Our bestselling festive collection",
  },
  {
    name: "Kaju Katli Special",
    category: "Kaju",
    price: 499,
    image: "/assets/generated/product-kaju-box.dim_600x600.jpg",
    tagline: "Pure cashew, silver varq",
  },
  {
    name: "Dry Fruits Hamper",
    category: "Dry Fruits",
    price: 799,
    image: "/assets/generated/product-dryfruits-box.dim_600x600.jpg",
    tagline: "Perfect corporate gift",
  },
  {
    name: "Mini Sweet Box",
    category: "Mini",
    price: 299,
    image: "/assets/generated/product-small-box.dim_600x600.jpg",
    tagline: "Ideal for return gifts",
  },
];

const WHY_CHOOSE_US = [
  {
    icon: Sparkles,
    title: "Unmatched Quality",
    description:
      "Every sweet is handcrafted using authentic recipes passed down through generations, with only the finest ingredients.",
  },
  {
    icon: Leaf,
    title: "Always Fresh",
    description:
      "We prepare fresh batches daily. No preservatives, no artificial flavours — just pure, natural mithai.",
  },
  {
    icon: Gift,
    title: "Endless Variety",
    description:
      "From classic kaju katli to seasonal specialties, we offer over 40 varieties of Indian sweets and gift box options.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.0, 0.0, 0.2, 1] },
  },
};

export default function HomePage() {
  const { openInquiry } = useInquiry();

  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-[520px] sm:min-h-[600px] flex items-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/generated/hero-banner.dim_1200x500.jpg)",
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/30" />
        {/* Decorative pattern */}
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

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-xl"
          >
            {/* Tagline chip */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-outfit font-semibold uppercase tracking-widest bg-primary/20 text-primary border border-primary/30 mb-5">
                <Star className="w-3 h-3 fill-primary" />
                Established in Mathura
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-fraunces text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary-foreground leading-[1.1] mb-4"
            >
              Shri Shyam
              <br />
              <span className="text-gold-gradient">Box Factory</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-outfit text-lg text-secondary-foreground/80 mb-8 leading-relaxed"
            >
              Crafting Sweetness Since Generations
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-outfit font-semibold shadow-gold"
              >
                <Link to="/products">
                  Browse Products
                  <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 hover:border-secondary-foreground/50 font-outfit"
                onClick={() => openInquiry()}
              >
                Place an Enquiry
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Featured Products ──────────────────────────────── */}
      <section className="py-16 sm:py-24 pattern-bg">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-xs font-outfit font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              Our Selection
            </span>
            <h2 className="font-fraunces text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Featured Gift Boxes
            </h2>
            <p className="font-outfit text-muted-foreground max-w-md mx-auto">
              Handpicked favourites for every celebration — from intimate
              gatherings to grand festivities.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURED_PRODUCTS.map((product) => (
              <motion.div
                key={product.name}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-border"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-outfit font-semibold bg-secondary/90 text-secondary-foreground backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-fraunces font-bold text-base text-foreground leading-tight mb-0.5">
                    {product.name}
                  </h3>
                  <p className="font-outfit text-xs text-muted-foreground mb-3">
                    {product.tagline}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-fraunces text-lg font-bold text-primary">
                      ₹{product.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => openInquiry(product.name)}
                      className="text-xs font-outfit font-semibold text-secondary hover:text-primary transition-colors underline underline-offset-2"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-center mt-10"
          >
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/40 text-primary hover:bg-primary/5 font-outfit font-semibold"
            >
              <Link to="/products">
                <Package className="mr-2 w-4 h-4" />
                View All Products
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────── */}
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
              Our Promise
            </span>
            <h2 className="font-fraunces text-3xl sm:text-4xl font-bold text-secondary-foreground">
              Why Choose Us
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {WHY_CHOOSE_US.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={itemVariants}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center mb-5 shadow-gold">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-fraunces text-xl font-bold text-secondary-foreground mb-2">
                  {title}
                </h3>
                <p className="font-outfit text-sm text-secondary-foreground/70 leading-relaxed max-w-xs">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────── */}
      <section className="py-16 pattern-bg">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="inline-block mb-6">
              <div className="w-12 h-0.5 bg-primary inline-block align-middle mr-3" />
              <span className="font-fraunces text-2xl">🪔</span>
              <div className="w-12 h-0.5 bg-primary inline-block align-middle ml-3" />
            </div>
            <h2 className="font-fraunces text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Celebrate Every Occasion
              <br />
              <span className="text-primary">with a Sweet Box</span>
            </h2>
            <p className="font-outfit text-muted-foreground mb-8 leading-relaxed">
              Diwali, Eid, weddings, birthdays, or just because — we have the
              perfect mithai box for every occasion. Custom orders and bulk
              corporate gifting available.
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-outfit font-semibold shadow-gold"
              onClick={() => openInquiry()}
            >
              Get a Custom Quote
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
