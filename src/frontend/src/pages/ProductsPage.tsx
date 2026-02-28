import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, Package } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInquiry } from "../context/InquiryContext";
import { useAddProduct, useGetAllProducts } from "../hooks/useQueries";

// ─── Seed data ─────────────────────────────────────────────────────────────

const SAMPLE_PRODUCTS = [
  {
    name: "Premium Assorted Box",
    category: "Assorted",
    price: 599,
    description:
      "A luxurious assortment of our finest mithai including laddoo, kaju katli, and barfi in a premium gift box.",
  },
  {
    name: "Kaju Katli Special",
    category: "Kaju",
    price: 499,
    description:
      "Pure cashew fudge diamonds, delicately crafted with silver varq. A timeless classic for every celebration.",
  },
  {
    name: "Dry Fruits Hamper",
    category: "Dry Fruits",
    price: 799,
    description:
      "A rich hamper of premium dry fruits and select sweets. Perfect for corporate gifting and festive occasions.",
  },
  {
    name: "Mini Sweet Box",
    category: "Mini",
    price: 299,
    description:
      "A compact sweet box ideal for small celebrations, return gifts, and token gestures of love.",
  },
];

// ─── Image map ─────────────────────────────────────────────────────────────

const PRODUCT_IMAGE_MAP: Record<string, string> = {
  "Premium Assorted Box":
    "/assets/generated/product-premium-box.dim_600x600.jpg",
  "Kaju Katli Special": "/assets/generated/product-kaju-box.dim_600x600.jpg",
  "Dry Fruits Hamper":
    "/assets/generated/product-dryfruits-box.dim_600x600.jpg",
  "Mini Sweet Box": "/assets/generated/product-small-box.dim_600x600.jpg",
};

const CATEGORY_COLORS: Record<string, string> = {
  Assorted: "bg-primary/10 text-primary border-primary/20",
  Kaju: "bg-amber-100 text-amber-800 border-amber-200",
  "Dry Fruits": "bg-orange-100 text-orange-800 border-orange-200",
  Mini: "bg-rose-100 text-rose-800 border-rose-200",
};

// ─── Card Skeleton ─────────────────────────────────────────────────────────

function ProductCardSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border shadow-card">
      <Skeleton className="aspect-square w-full" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <div className="flex items-center justify-between pt-1">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    </div>
  );
}

// ─── Product Card ──────────────────────────────────────────────────────────

interface ProductCardProps {
  name: string;
  category: string;
  price: number;
  description: string;
  onEnquire: () => void;
}

function ProductCard({
  name,
  category,
  price,
  description,
  onEnquire,
}: ProductCardProps) {
  const image = PRODUCT_IMAGE_MAP[name];
  const categoryClass =
    CATEGORY_COLORS[category] || "bg-muted text-muted-foreground border-border";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group bg-card rounded-xl overflow-hidden border border-border shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package
              className="w-12 h-12 text-muted-foreground/40"
              strokeWidth={1}
            />
          </div>
        )}
        {/* Category badge overlay */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-outfit font-semibold border ${categoryClass}`}
          >
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-fraunces text-lg font-bold text-foreground leading-snug mb-2">
          {name}
        </h3>
        <p className="font-outfit text-sm text-muted-foreground leading-relaxed flex-1 mb-4 line-clamp-3">
          {description}
        </p>
        <div className="flex items-center justify-between gap-3 mt-auto">
          <span className="font-fraunces text-xl font-bold text-primary">
            ₹{price}
          </span>
          <Button
            size="sm"
            onClick={onEnquire}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-outfit font-semibold"
          >
            Enquire Now
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const { openInquiry } = useInquiry();
  const { data: products, isLoading, isError } = useGetAllProducts();
  const { mutate: addProduct, isPending: isSeeding } = useAddProduct();

  // Seed sample products if the list is empty
  useEffect(() => {
    if (products && products.length === 0) {
      // Add all sample products in parallel
      Promise.all(
        SAMPLE_PRODUCTS.map(
          (p) =>
            new Promise<void>((resolve) => {
              addProduct(
                {
                  name: p.name,
                  description: p.description,
                  price: p.price,
                  category: p.category,
                },
                { onSettled: () => resolve() },
              );
            }),
        ),
      );
    }
  }, [products, addProduct]);

  const isSeededLoading = isLoading || (products?.length === 0 && isSeeding);

  return (
    <div className="pattern-bg min-h-screen">
      {/* Page Header */}
      <section className="bg-secondary py-14 sm:py-20 relative overflow-hidden">
        {/* Decorative */}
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
              Our Collection
            </span>
            <h1 className="font-fraunces text-4xl sm:text-5xl font-bold text-secondary-foreground mb-3">
              Gift Box Catalogue
            </h1>
            <p className="font-outfit text-secondary-foreground/70 max-w-md mx-auto">
              Each box is crafted with love and the finest ingredients. Choose
              your favourite or let us build a custom box for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          {isSeededLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-20">
              <p className="font-outfit text-muted-foreground mb-4">
                Failed to load products. Please try again.
              </p>
            </div>
          ) : (
            <>
              {/* Loading indicator while seeding */}
              {isSeeding && (
                <div className="flex items-center justify-center gap-2 mb-8 text-sm font-outfit text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading products...
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {(products ?? SAMPLE_PRODUCTS).map((product) => (
                  <ProductCard
                    key={product.name}
                    name={product.name}
                    category={product.category}
                    price={product.price}
                    description={product.description}
                    onEnquire={() => openInquiry(product.name)}
                  />
                ))}
              </div>
            </>
          )}

          {/* Custom order CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-14 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border shadow-card">
              <Badge
                variant="outline"
                className="text-primary border-primary/30 font-outfit text-xs"
              >
                Custom Orders
              </Badge>
              <span className="font-outfit text-sm text-muted-foreground">
                Need something special? We do bulk and custom gifting!
              </span>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-outfit font-semibold"
                onClick={() => openInquiry()}
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
