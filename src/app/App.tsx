import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import {
  ShoppingCart,
  Menu,
  X,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Instagram,
  Phone,
  ExternalLink,
  Plus,
  Minus,
  Trash2,
  Check,
  Leaf,
  Shield,
  Droplets,
  Zap,
  ArrowRight,
  BookOpen,
  Star,
} from "lucide-react";

import logoImg from "/logo.png";
import heroMainImg from "@/imports/WhatsApp_Image_2026-07-11_at_12.03.40.jpeg";
import heroOilImg from "@/imports/WhatsApp_Image_2026-07-11_at_12.03.40__1_.jpeg";
import productButterImg from "@/imports/WhatsApp_Image_2026-07-11_at_12.03.40__2_.jpeg";
import productJarsImg from "@/imports/WhatsApp_Image_2026-07-11_at_12.03.40__3_.jpeg";
import productOilImg from "@/imports/0c176f7f-e5e6-4128-b445-8d4c4f3ad134.png";

// ─── Types ────────────────────────────────────────────────────────────────────

type Page =
  | "home"
  | "products"
  | "about"
  | "faq"
  | "blog"
  | "resources"
  | "comparison";
type CheckoutStep = "cart" | "form" | "confirmation";

interface Product {
  id: number;
  name: string;
  price: number | null;
  originalPrice: number | null;
  image: string;
  description: string;
  benefits: string[];
  howToUse: string;
  priceOnRequest?: boolean;
}

interface CartItem {
  product: Product;
  qty: number;
}

interface OrderForm {
  name: string;
  email: string;
  phone: string;
  address: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const products: Product[] = [
  {
    id: 1,
    name: "Almond & Shea Butter Hair Butter",
    price: 5000,
    originalPrice: 15000,
    image: productButterImg as unknown as string,
    description:
      "Deeply moisturizes, softens, and reduces breakage while supporting healthy hair growth. Natural, nutrient-rich formula perfect for all hair types.",
    benefits: [
      "Deeply moisturizes and softens hair",
      "Reduces breakage significantly",
      "Supports healthy hair growth",
      "Natural, nutrient-rich formula",
      "Suitable for all hair types",
    ],
    howToUse:
      "Apply a small amount, massage into scalp and hair, 2–3 times a week.",
  },
  {
    id: 2,
    name: "Almond & Shea Butter Hair Cream",
    price: 3000,
    originalPrice: 5000,
    image: productJarsImg as unknown as string,
    description:
      "Enriched with essential oils, butters, vitamins, and herbs to promote hair growth and manage dryness and breakage.",
    benefits: [
      "Enriched with essential oils & butters",
      "Promotes healthy hair growth",
      "Manages dryness and breakage",
      "Vitamins and herbs infused",
      "Lightweight daily formula",
    ],
    howToUse:
      "Apply generously to damp or dry hair, distributing evenly from root to tip. Use 2–3 times weekly.",
  },
  {
    id: 3,
    name: "Hair Growth & Scalp Treatment Oil",
    price: 8000,
    originalPrice: 10000,
    image: productOilImg as unknown as string,
    description:
      "Blend of olive oil, sunflower oil, shea oil, antioxidants, Vitamins E, D, and B7, infused directly into the scalp to target thinning and slow growth at the root.",
    benefits: [
      "Targets thinning and slow growth at the root",
      "Blend of olive, sunflower, and shea oils",
      "Antioxidants + Vitamins E, D & B7",
      "Directly nourishes the scalp",
      "Stimulates healthy hair follicles",
    ],
    howToUse:
      "Apply a few drops directly to the scalp. Massage gently in circular motions. Use 2–3 times per week for best results.",
  },
  {
    id: 4,
    name: "Herbal Hair Oil — For Hair Fall Control (250ml)",
    price: null,
    originalPrice: null,
    image: heroOilImg as unknown as string,
    description:
      "Formulated with onion oil, garlic powder, black seed oil, fenugreek oil, and rosemary powder. Reduces hair fall, strengthens roots, promotes healthy growth, adds shine.",
    benefits: [
      "Reduces hair fall noticeably",
      "Strengthens hair roots",
      "Promotes healthy growth",
      "Adds natural shine",
      "No caffeine — dermatologically tested",
    ],
    howToUse:
      "Warm a small amount, apply to scalp and hair lengths. Massage for 5 minutes. Leave for at least 30 minutes before washing.",
    priceOnRequest: true,
  },
];

const navLinks: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "Products & Pricing", page: "products" },
  { label: "About Us", page: "about" },
  { label: "FAQ", page: "faq" },
  { label: "Blog", page: "blog" },
  { label: "Resources", page: "resources" },
  { label: "Comparison & Glossary", page: "comparison" },
];

// ─── Shared Components ────────────────────────────────────────────────────────

function CtaButton({
  children,
  onClick,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-[#C1502E] hover:bg-[#A8401F] text-white font-semibold px-6 py-3 rounded-sm transition-colors duration-200 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

function Header({
  currentPage,
  setPage,
  cartCount,
  onCartOpen,
}: {
  currentPage: Page;
  setPage: (p: Page) => void;
  cartCount: number;
  onCartOpen: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (page: Page) => {
    setPage(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B3D36] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => navigate("home")}
            className="flex items-center cursor-pointer"
          >
            <ImageWithFallback
              src={logoImg}
              alt="Siden Cosmetics"
              className="h-10 md:h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  currentPage === link.page
                    ? "text-[#C9A227]"
                    : "text-white/80 hover:text-[#C9A227]"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onCartOpen}
              className="relative text-white hover:text-[#C9A227] transition-colors cursor-pointer p-1"
              aria-label="Open cart"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C1502E] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white hover:text-[#C9A227] transition-colors cursor-pointer p-1"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B3D36] border-t border-white/10 px-4 pb-4">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => navigate(link.page)}
              className={`block w-full text-left py-3 text-sm font-medium border-b border-white/10 cursor-pointer ${
                currentPage === link.page ? "text-[#C9A227]" : "text-white/80"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const navigate = (page: Page) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="bg-[#0B3D36] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/20">
          {/* Brand */}
          <div>
            <ImageWithFallback
              src={logoImg}
              alt="Siden Cosmetics"
              className="h-12 w-auto object-contain mb-3"
            />
            <p className="text-[#C9A227] font-medium text-sm italic mb-4">
              "Natural Care. Real Results."
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/70">
              <a
                href="tel:09122803318"
                className="flex items-center gap-2 hover:text-[#C9A227] transition-colors"
              >
                <Phone size={14} /> 09122803318
              </a>
              <a
                href="https://instagram.com/sidencosmetics_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C9A227] transition-colors"
              >
                <Instagram size={14} /> @sidencosmetics_
              </a>
              <a
                href="https://flutterwave.com/store/sidencosmetics"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#C9A227] transition-colors"
              >
                <ExternalLink size={14} /> flutterwave.com/store/sidencosmetics
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#C9A227] font-semibold mb-4 uppercase tracking-wide text-xs">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => navigate(link.page)}
                  className="text-sm text-white/70 hover:text-[#C9A227] text-left transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Instagram */}
          <div>
            <h4 className="text-[#C9A227] font-semibold mb-4 uppercase tracking-wide text-xs">
              Follow Us
            </h4>
            <p className="text-sm text-white/70 mb-4">
              Hair tips, product launches, and real results from our community.
            </p>
            <a
              href="https://instagram.com/sidencosmetics_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-[#C9A227]/20 text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors"
            >
              <Instagram size={16} /> @sidencosmetics_
            </a>
          </div>
        </div>

        <div className="pt-6 text-center text-sm text-white/50">
          © Siden Cosmetics. Your hair deserves the best.
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Widget ──────────────────────────────────────────────────────────

function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const options = [
    {
      label: "I want to shop",
      msg: "Hi Siden Cosmetics! I'd like to place an order.",
    },
    { label: "Track my order", msg: "Hi! I'd like to track my recent order." },
    {
      label: "Ask a question",
      msg: "Hi Siden Cosmetics! I have a question about your products.",
    },
  ];

  const continueOnWhatsApp = () => {
    const msg = selected || "Hi Siden Cosmetics! I need some help.";
    window.open(
      `https://wa.me/2349122803318?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="bg-white rounded-xl shadow-2xl border border-gray-100 w-72 overflow-hidden">
          <div className="bg-[#0B3D36] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#C9A227] flex items-center justify-center">
                <MessageCircle size={16} className="text-white" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Siden Cosmetics
                </p>
                <p className="text-white/60 text-xs">
                  Usually replies instantly
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/60 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
          <div className="p-4">
            <div className="bg-[#F7F1E8] rounded-lg p-3 mb-4 text-sm text-[#1A1A1A]">
              Hi! Need help choosing a product or tracking an order? 👋
            </div>
            <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">
              Quick replies
            </p>
            <div className="flex flex-col gap-2 mb-4">
              {options.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setSelected(opt.msg)}
                  className={`text-left text-sm px-3 py-2 rounded-lg border transition-all cursor-pointer ${
                    selected === opt.msg
                      ? "border-[#0B3D36] bg-[#0B3D36]/5 text-[#0B3D36] font-medium"
                      : "border-gray-200 hover:border-[#0B3D36]/30 text-gray-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              onClick={continueOnWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#1da551] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} /> Continue on WhatsApp
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#1da551] text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        aria-label="Open WhatsApp chat"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}

// ─── Cart Drawer ──────────────────────────────────────────────────────────────

function CartDrawer({
  cart,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, qty: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.qty,
    0,
  );

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40" onClick={onClose} />
      <div className="w-full max-w-md bg-white flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-['Playfair_Display'] text-xl font-semibold text-[#1A1A1A]">
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingCart size={48} className="text-gray-200" />
            <p className="text-gray-500">Your cart is empty.</p>
            <button
              onClick={onClose}
              className="text-[#0B3D36] underline text-sm cursor-pointer"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 pb-4 border-b border-gray-100"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F7F1E8] shrink-0">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1A1A1A] line-clamp-2">
                      {item.product.name}
                    </p>
                    <p className="text-[#C1502E] font-semibold text-sm mt-0.5">
                      ₦{(item.product.price ?? 0).toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          onUpdateQty(item.product.id, item.qty - 1)
                        }
                        className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#0B3D36] cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm w-6 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQty(item.product.id, item.qty + 1)
                        }
                        className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#0B3D36] cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                      <button
                        onClick={() => onRemove(item.product.id)}
                        className="ml-2 text-red-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-[#1A1A1A]">
                      ₦{((item.product.price ?? 0) * item.qty).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-gray-100 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold text-[#1A1A1A]">
                  ₦{subtotal.toLocaleString()}
                </span>
              </div>
              <CtaButton onClick={onCheckout} className="w-full text-center">
                Proceed to Checkout
              </CtaButton>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Checkout Form ────────────────────────────────────────────────────────────

function CheckoutPage({
  cart,
  onBack,
  onConfirm,
}: {
  cart: CartItem[];
  onBack: () => void;
  onConfirm: () => void;
}) {
  const [form, setForm] = useState<OrderForm>({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.qty,
    0,
  );

  const handlePaystack = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    if (window.PaystackPop) {
      // @ts-ignore
      const handler = window.PaystackPop.setup({
        key: "pk_live_xxxx",
        email: form.email || "customer@siden.com",
        amount: subtotal * 100,
        currency: "NGN",
        ref: `SIDEN-${Date.now()}`,
        metadata: { name: form.name, phone: form.phone, address: form.address },
        callback: () => onConfirm(),
        onClose: () => {},
      });
      handler.openIframe();
    } else {
      onConfirm();
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F1E8] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#0B3D36] text-sm mb-8 hover:underline cursor-pointer"
        >
          ← Back to Cart
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl font-semibold text-[#0B3D36] mb-6">
              Delivery Details
            </h2>
            <form onSubmit={handlePaystack} className="space-y-4">
              {[
                {
                  label: "Full Name",
                  key: "name",
                  type: "text",
                  placeholder: "Amara Okafor",
                },
                {
                  label: "Email Address",
                  key: "email",
                  type: "email",
                  placeholder: "amara@email.com",
                },
                {
                  label: "Phone Number",
                  key: "phone",
                  type: "tel",
                  placeholder: "08012345678",
                },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                    {label}
                  </label>
                  <input
                    type={type}
                    required
                    placeholder={placeholder}
                    value={form[key as keyof OrderForm]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B3D36] bg-white"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                  Delivery Address
                </label>
                <textarea
                  required
                  placeholder="House number, street, city, state"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  rows={3}
                  className="w-full border border-gray-300 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B3D36] bg-white resize-none"
                />
              </div>
              <CtaButton type="submit" className="w-full mt-2">
                Pay ₦{subtotal.toLocaleString()} with Paystack
              </CtaButton>
              <p className="text-xs text-gray-500 text-center mt-2">
                Payments processed securely via Paystack. You can also order via
                WhatsApp: 09122803318.
              </p>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-sm p-6 border border-gray-100 h-fit">
            <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#0B3D36] mb-4">
              Order Summary
            </h3>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between text-sm"
                >
                  <span className="text-gray-700 flex-1 pr-4 line-clamp-1">
                    {item.product.name} × {item.qty}
                  </span>
                  <span className="font-medium whitespace-nowrap">
                    ₦{((item.product.price ?? 0) * item.qty).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-[#C1502E]">
                ₦{subtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              All prices in Nigerian Naira (NGN). Discounts reflect current
              promotional pricing and are subject to change.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Confirmation ─────────────────────────────────────────────────────────────

function ConfirmationPage({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="min-h-screen bg-[#F7F1E8] flex items-center justify-center px-4">
      <div className="bg-white rounded-sm border border-gray-100 p-12 max-w-md w-full text-center shadow-sm">
        <div className="w-16 h-16 bg-[#0B3D36] rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={32} className="text-white" />
        </div>
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-3">
          Order Confirmed!
        </h2>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          Thank you for your purchase. We'll reach out via phone or WhatsApp to
          confirm your delivery details.
        </p>
        <p className="text-sm text-gray-500 mb-8">
          Questions? WhatsApp us at{" "}
          <a
            href="https://wa.me/2349122803318"
            className="text-[#0B3D36] underline"
          >
            09122803318
          </a>
        </p>
        <CtaButton onClick={onContinue} className="w-full">
          Continue Shopping
        </CtaButton>
      </div>
    </div>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({
  product,
  onAddToCart,
  onViewDetail,
}: {
  product: Product;
  onAddToCart: (p: Product) => void;
  onViewDetail: (p: Product) => void;
}) {
  return (
    <div className="bg-white rounded-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow duration-200 flex flex-col">
      <button
        className="aspect-square overflow-hidden cursor-pointer block"
        onClick={() => onViewDetail(product)}
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </button>
      <div className="p-4 flex flex-col flex-1">
        <button
          onClick={() => onViewDetail(product)}
          className="text-left cursor-pointer"
        >
          <h3 className="font-['Playfair_Display'] text-base font-semibold text-[#0B3D36] mb-2 leading-tight hover:text-[#C1502E] transition-colors">
            {product.name}
          </h3>
        </button>
        <div className="flex items-baseline gap-2 mb-3">
          {product.priceOnRequest ? (
            <span className="text-[#0B3D36] font-semibold text-sm">
              Price on Request
            </span>
          ) : (
            <>
              <span className="text-[#C1502E] font-bold text-lg">
                ₦{product.price?.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-gray-400 text-sm line-through">
                  ₦{product.originalPrice.toLocaleString()}
                </span>
              )}
            </>
          )}
        </div>
        <p className="text-sm text-gray-600 flex-1 line-clamp-2 mb-4">
          {product.description}
        </p>
        {product.priceOnRequest ? (
          <a
            href="https://wa.me/2349122803318?text=Hi! I'd like to enquire about the Herbal Hair Oil price."
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#0B3D36] text-[#0B3D36] hover:bg-[#0B3D36] hover:text-white text-sm font-semibold px-4 py-2.5 rounded-sm text-center transition-colors"
          >
            Enquire on WhatsApp
          </a>
        ) : (
          <CtaButton onClick={() => onAddToCart(product)} className="w-full">
            Add to Cart
          </CtaButton>
        )}
      </div>
    </div>
  );
}

// ─── Product Detail Modal ─────────────────────────────────────────────────────

function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: {
  product: Product;
  onClose: () => void;
  onAddToCart: (p: Product, qty: number) => void;
}) {
  const [qty, setQty] = useState(1);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="font-['Playfair_Display'] text-xl font-semibold text-[#0B3D36]">
            Product Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="aspect-square md:aspect-auto">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex flex-col">
            <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-2">
              {product.name}
            </h3>
            <div className="flex items-baseline gap-2 mb-4">
              {product.priceOnRequest ? (
                <span className="text-[#0B3D36] font-semibold">
                  Price on Request
                </span>
              ) : (
                <>
                  <span className="text-[#C1502E] font-bold text-2xl">
                    ₦{product.price?.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-gray-400 text-sm line-through">
                      ₦{product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </>
              )}
            </div>
            <p className="text-sm text-gray-700 mb-4 leading-relaxed">
              {product.description}
            </p>

            <div className="mb-4">
              <h4 className="font-semibold text-[#0B3D36] text-sm mb-2">
                Key Benefits
              </h4>
              <ul className="space-y-1">
                {product.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <Check
                      size={14}
                      className="text-[#C9A227] mt-0.5 shrink-0"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-[#0B3D36] text-sm mb-1">
                How to Use
              </h4>
              <p className="text-sm text-gray-600 italic">{product.howToUse}</p>
            </div>

            {!product.priceOnRequest && (
              <div className="flex items-center gap-3 mt-auto">
                <div className="flex items-center border border-gray-300 rounded-sm">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3 py-2 text-gray-600 hover:text-[#0B3D36] cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-3 text-sm font-medium">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-2 text-gray-600 hover:text-[#0B3D36] cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <CtaButton
                  onClick={() => {
                    onAddToCart(product, qty);
                    onClose();
                  }}
                  className="flex-1"
                >
                  Add to Cart
                </CtaButton>
              </div>
            )}
            {product.priceOnRequest && (
              <a
                href="https://wa.me/2349122803318?text=Hi! I'd like to enquire about the Herbal Hair Oil."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto border border-[#0B3D36] text-[#0B3D36] hover:bg-[#0B3D36] hover:text-white text-sm font-semibold px-4 py-2.5 rounded-sm text-center transition-colors"
              >
                Enquire on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page: Home ───────────────────────────────────────────────────────────────

function HomePage({
  setPage,
  onAddToCart,
  onViewDetail,
}: {
  setPage: (p: Page) => void;
  onAddToCart: (p: Product) => void;
  onViewDetail: (p: Product) => void;
}) {
  const trustItems = [
    { icon: <Leaf size={20} />, label: "Natural Oils Nourish Hair" },
    { icon: <Shield size={20} />, label: "Dermatologically Tested" },
    { icon: <Droplets size={20} />, label: "For All Hair Types" },
    { icon: <Zap size={20} />, label: "No Caffeine" },
  ];

  const whySiden = [
    "Reduces hair fall at the root",
    "Strengthens hair roots naturally",
    "Promotes consistent, healthy growth",
    "Adds lasting shine and softness",
    "Formulated for all hair types",
    "No harsh chemicals or caffeine",
  ];

  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-[#0B3D36]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroMainImg}
            alt="Woman holding Siden Cosmetics Hair Butter"
            className="w-full h-full object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B3D36]/90 via-[#0B3D36]/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-4">
              Nigerian Natural Hair Care
            </p>
            <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
              Grow Your Hair — With Siden.
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 leading-relaxed">
              Nourish. Strengthen. Grow — with Nature.
            </p>
            <CtaButton
              onClick={() => setPage("products")}
              className="text-base px-8 py-4"
            >
              Shop Now
            </CtaButton>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#C9A227] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-[#0B3D36] font-semibold text-sm"
              >
                {item.icon}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Siden */}
      <section className="bg-[#0B3D36] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-3">
                Why Choose Siden?
              </p>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-semibold text-white mb-6">
                The difference starts at your scalp.
              </h2>
              <p className="text-white/70 text-base mb-8 leading-relaxed">
                Most hair products treat the strand. Siden treats the source —
                your scalp. Every formula is crafted with natural oils, butters,
                vitamins, and herbs that nourish from the root.
              </p>
              <ul className="space-y-3">
                {whySiden.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-white/80 text-sm"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#C9A227]/20 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-[#C9A227]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-sm overflow-hidden aspect-[4/5]">
                <ImageWithFallback
                  src={heroOilImg}
                  alt="Woman with natural hair holding Siden Hair Oil"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#C9A227] text-[#0B3D36] p-4 rounded-sm font-semibold text-sm">
                4 Products.
                <br />
                Real Results.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-3">
              Best Sellers
            </p>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-semibold text-[#0B3D36]">
              Our Featured Products
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onViewDetail={onViewDetail}
              />
            ))}
          </div>
          <div className="text-center">
            <button
              onClick={() => {
                setPage("products");
                window.scrollTo({ top: 0 });
              }}
              className="inline-flex items-center gap-2 text-[#0B3D36] font-semibold hover:text-[#C1502E] transition-colors cursor-pointer"
            >
              View All Products <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F7F1E8] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-3">
              Real Results
            </p>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-semibold text-[#0B3D36]">
              What Our Customers Are Saying
            </h2>
            <p className="text-gray-600 mt-3 text-sm max-w-md mx-auto">
              From Lagos to Port Harcourt — Nigerian women are seeing the
              difference.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Chidinma O.",
                location: "Lagos Island",
                rating: 5,
                text: "I have been struggling with hair fall for two years. After just three weeks of using the Herbal Hair Oil, the difference is clear — my edges are coming back! Siden is not like the other products that just smell nice and do nothing. This one actually works.",
                product: "Herbal Hair Oil",
              },
              {
                name: "Blessing A.",
                location: "Abuja, FCT",
                rating: 5,
                text: "My sister brought the Hair Butter for me from Lagos and I almost did not try it because I thought it was just another cream. E shock me! My hair is so soft and the breakage has reduced 100%. I have already ordered three more jars for myself and my mum.",
                product: "Almond & Shea Butter Hair Butter",
              },
              {
                name: "Fatima M.",
                location: "Kano",
                rating: 5,
                text: "The Scalp Treatment Oil is a godsend. I used to scratch my scalp every day, it was so dry and flaky. After two weeks of using it twice a week, no more itching. My hair is growing faster too. Honestly Siden is a blessing. I will never use another brand.",
                product: "Hair Growth & Scalp Treatment Oil",
              },
              {
                name: "Ngozi E.",
                location: "Port Harcourt",
                rating: 5,
                text: "I ordered on WhatsApp and delivery came the next day! The Hair Cream smells amazing and is so light — no greasiness at all. My natural 4C hair has never looked this healthy. I showed my coworkers and three of them have already placed orders.",
                product: "Almond & Shea Butter Hair Cream",
              },
              {
                name: "Amaka I.",
                location: "Enugu",
                rating: 5,
                text: "Siden products are the real deal. I tried so many things for my dry scalp and nothing helped until I found this brand on Instagram. The ingredients are pure and natural, you can even smell the difference. My scalp is breathing again. Thank you Siden!",
                product: "Hair Growth & Scalp Treatment Oil",
              },
              {
                name: "Rukayat B.",
                location: "Ibadan",
                rating: 5,
                text: "Affordable price, premium quality — that is the best way I can describe Siden. At first I thought the price was too good to be true but after using the Hair Butter for one month, I am convinced. My hair is longer, thicker and my husband says it looks different every week!",
                product: "Almond & Shea Butter Hair Butter",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-sm border border-gray-100 p-6 flex flex-col"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-[#C9A227] fill-[#C9A227]"
                    />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-4 italic">
                  "{t.text}"
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-[#0B3D36] text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                  <p className="text-xs text-[#C1502E] font-medium mt-1">
                    {t.product}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Strip */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-[#0B3D36] mb-3">
            <Instagram size={20} />
            <span className="font-semibold">Follow Our Journey</span>
          </div>
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-4">
            @sidencosmetics_
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Weekly hair tips, before & after results, and product launches.
          </p>
          <a
            href="https://instagram.com/sidencosmetics_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0B3D36] hover:bg-[#0a3530] text-white px-6 py-3 rounded-sm font-medium text-sm transition-colors"
          >
            <Instagram size={16} /> Follow on Instagram
          </a>
        </div>
      </section>
    </div>
  );
}

// ─── Page: Products & Pricing ─────────────────────────────────────────────────

function ProductsPage({
  onAddToCart,
  onViewDetail,
}: {
  onAddToCart: (p: Product) => void;
  onViewDetail: (p: Product) => void;
}) {
  return (
    <div className="min-h-screen bg-[#F7F1E8]">
      {/* Header */}
      <div className="relative bg-[#0B3D36] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={productButterImg}
            alt="Siden Cosmetics product collection"
            className="w-full h-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B3D36]/80 to-[#0B3D36]" />
        </div>
        <div className="relative z-10 py-20 px-4 text-center">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-2">
            Our Collection
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            Products & Pricing
          </h1>
          <p className="text-white/70 mt-3 text-base max-w-xl mx-auto">
            Every formula crafted with natural oils, butters, vitamins, and
            herbs — nothing harsh.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={onAddToCart}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>

        {/* Disclaimer */}
        <div className="bg-white border border-gray-100 rounded-sm p-5 text-xs text-gray-500 leading-relaxed">
          <strong className="text-gray-700">Note:</strong> All prices in
          Nigerian Naira (NGN). Discounts reflect current promotional pricing
          and are subject to change. Payments processed securely via Paystack.
          Orders can also be placed via WhatsApp:{" "}
          <a href="tel:09122803318" className="text-[#0B3D36] underline">
            09122803318
          </a>
          .
        </div>
      </div>
    </div>
  );
}

// ─── Page: About ──────────────────────────────────────────────────────────────

function AboutPage() {
  const pillars = [
    {
      title: "Who We Are",
      body: "Siden Cosmetics is a Nigerian natural hair and skin care brand built on natural oils, butters, vitamins, and herbs — nothing harsh. We believe great hair begins with a healthy scalp, not expensive products.",
    },
    {
      title: "Our Mission",
      body: "To cater for all skin and hair needs with high-quality, affordable products that enhance your natural look. We bring the best of nature into every bottle and jar we produce.",
    },
    {
      title: "Why Customers Trust Us",
      body: "Dermatologically tested formulas, natural ingredient sourcing, no caffeine or harsh chemicals, and responsive support via WhatsApp and Instagram.",
    },
    {
      title: "Our Promise",
      body: "Healthy hair starts at the scalp — every Siden formula nourishes the scalp directly. Your hair deserves the best, and we take that seriously in every formulation.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F1E8]">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-[#0B3D36]">
        <ImageWithFallback
          src={heroMainImg}
          alt="Siden Cosmetics brand"
          className="w-full h-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-2">
            Our Story
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            About Siden Cosmetics
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white border border-gray-100 rounded-sm p-7"
            >
              <div className="w-10 h-0.5 bg-[#C9A227] mb-4" />
              <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#0B3D36] mb-3">
                {pillar.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Brand image block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-sm">
          <div className="bg-[#0B3D36] flex flex-col justify-center p-10">
            <ImageWithFallback
              src={logoImg}
              alt="Siden Cosmetics logo"
              className="h-16 w-auto object-contain mb-6"
            />
            <p className="text-[#C9A227] italic font-['Playfair_Display'] text-xl mb-4">
              "Natural Care. Real Results."
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              From Lagos to every corner of Nigeria — and beyond — Siden
              Cosmetics is committed to making premium natural hair care
              accessible to everyone.
            </p>
          </div>
          <div className="aspect-[4/3] md:aspect-auto">
            <ImageWithFallback
              src={heroOilImg}
              alt="Model holding Siden Hair Oil"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page: FAQ ────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "What makes Siden different from other hair care brands?",
    a: "Siden products are formulated with 100% natural oils, butters, vitamins, and herbs — no caffeine or harsh chemicals. Every formula is dermatologically tested and designed to nourish the scalp directly, targeting the root cause of hair concerns rather than just the surface.",
  },
  {
    q: "Are Siden products suitable for all hair types?",
    a: "Yes! Our entire range is formulated to work for all hair types — from fine and straight to thick, kinky, or coily. Whether you have relaxed, natural, or transitioning hair, Siden products nourish from root to tip.",
  },
  {
    q: "How often should I use the products?",
    a: "We recommend using our products 2–3 times per week for optimal results. This allows your scalp to absorb the natural nutrients without over-saturation.",
  },
  {
    q: "How can I place an order?",
    a: "You can order directly on our website via the Products & Pricing page and pay securely with Paystack (cards and bank transfer). You can also place orders via WhatsApp: 09122803318.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major Nigerian debit/credit cards and bank transfers via Paystack's secure checkout. You can also arrange payment directly through WhatsApp.",
  },
  {
    q: "Do you deliver nationwide? What are the delivery fees?",
    a: "We currently deliver across Nigeria. Delivery zones and fees are confirmed at checkout or via WhatsApp — please reach out at 09122803318 for the latest delivery rates in your area.",
  },
  {
    q: "When will I start seeing results?",
    a: "Most customers notice reduced hair fall and improved scalp comfort within a few weeks of consistent use (2–3 times per week). Full hair growth results may take 8–12 weeks.",
  },
  {
    q: "What is your returns or exchange policy?",
    a: "Your satisfaction matters. If you have an issue with your order, please contact us on WhatsApp (09122803318) within 7 days of delivery. Returns and exchanges are handled case by case.",
  },
];

function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F1E8]">
      <div className="relative bg-[#0B3D36] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroOilImg}
            alt="Woman with natural hair"
            className="w-full h-full object-cover object-top opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B3D36]/70 to-[#0B3D36]" />
        </div>
        <div className="relative z-10 py-20 text-center px-4">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-2">
            Support
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            Frequently Asked Questions
          </h1>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer group"
              >
                <span className="font-medium text-[#0B3D36] text-sm md:text-base pr-4 group-hover:text-[#C1502E] transition-colors">
                  {faq.q}
                </span>
                {openIdx === i ? (
                  <ChevronUp size={18} className="text-[#C9A227] shrink-0" />
                ) : (
                  <ChevronDown size={18} className="text-[#C9A227] shrink-0" />
                )}
              </button>
              {openIdx === i && (
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-12 text-center bg-[#0B3D36] rounded-sm p-8">
          <p className="text-white font-['Playfair_Display'] text-xl mb-2">
            Still have questions?
          </p>
          <p className="text-white/70 text-sm mb-5">
            Chat with us directly on WhatsApp — we usually respond within
            minutes.
          </p>
          <a
            href="https://wa.me/2349122803318"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da551] text-white px-6 py-3 rounded-sm text-sm font-semibold transition-colors"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Page: Blog ───────────────────────────────────────────────────────────────

const articles = [
  {
    tag: "Scalp Health",
    date: "Monday",
    title: "Healthy Hair Starts at the Scalp",
    excerpt:
      "Healthy hair starts where you can't see it — your scalp. A congested or dry scalp slows growth and causes flaking no matter how expensive your products are. Siden hair oils nourish the scalp directly. Massage a few drops in twice a week and feel the difference within days.",
    readTime: "3 min read",
    isLive: true,
  },
  {
    tag: "Hair Science",
    date: "Coming Soon",
    title: "Understanding Hair Porosity",
    excerpt:
      "Why does your hair absorb products differently from your friend's? It all comes down to hair porosity — and knowing yours changes everything about how you moisturize.",
    readTime: "5 min read",
    isLive: false,
  },
  {
    tag: "Routine Guide",
    date: "Coming Soon",
    title: "Building a Simple Hair Growth Routine",
    excerpt:
      "A great hair routine doesn't need to be complicated. We break down a simple, effective weekly regimen using Siden products that takes less than 15 minutes.",
    readTime: "4 min read",
    isLive: false,
  },
  {
    tag: "Ingredients",
    date: "Coming Soon",
    title: "Natural Oils vs. Synthetic Ingredients",
    excerpt:
      "What's actually in your hair product? We compare natural oils to synthetic alternatives and explain why what's in the bottle matters more than the price tag.",
    readTime: "6 min read",
    isLive: false,
  },
];

function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F7F1E8]">
      <div className="relative bg-[#0B3D36] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={productJarsImg}
            alt="Siden Cosmetics product range"
            className="w-full h-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B3D36]/80 to-[#0B3D36]" />
        </div>
        <div className="relative z-10 py-20 text-center px-4">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-2">
            Knowledge
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            Blog & Articles
          </h1>
          <p className="text-white/70 mt-3 text-sm">
            Hair tips, product education, and real results from our community.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article, i) => (
            <div
              key={i}
              className={`bg-white border border-gray-100 rounded-sm overflow-hidden flex flex-col ${
                !article.isLive ? "opacity-70" : ""
              }`}
            >
              {/* Color strip */}
              <div
                className={`h-1.5 ${i === 0 ? "bg-[#C9A227]" : "bg-gray-200"}`}
              />
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#C1502E] uppercase tracking-wide">
                    {article.tag}
                  </span>
                  {!article.isLive && (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </div>
                <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#0B3D36] mb-2 leading-tight">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-400 mt-auto">
                  <span className="flex items-center gap-1">
                    <BookOpen size={12} /> {article.readTime}
                  </span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          Follow{" "}
          <a
            href="https://instagram.com/sidencosmetics_"
            className="text-[#0B3D36] font-medium underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            @sidencosmetics_
          </a>{" "}
          on Instagram for weekly hair tips.
        </div>
      </div>
    </div>
  );
}

// ─── Page: Resources ──────────────────────────────────────────────────────────

const concerns = [
  {
    concern: "Dry or Flaking Scalp",
    product: "Hair Growth & Scalp Treatment Oil",
    productId: 3,
    icon: "💧",
    description:
      "A dry scalp needs deep oil nourishment. The Scalp Treatment Oil penetrates the follicle to restore moisture balance.",
  },
  {
    concern: "Hair Fall & Thinning",
    product: "Herbal Hair Oil",
    productId: 4,
    icon: "🌿",
    description:
      "Onion oil, black seed, and fenugreek work together to reduce fall and reinforce weak roots from the inside out.",
  },
  {
    concern: "Breakage & Dryness",
    product: "Hair Butter or Hair Cream",
    productId: 1,
    icon: "✨",
    description:
      "Almond and shea butter seal in moisture and rebuild the hair strand, dramatically reducing snap and split ends.",
  },
  {
    concern: "General Maintenance & Shine",
    product: "Almond & Shea Butter Hair Cream",
    productId: 2,
    icon: "⭐",
    description:
      "A lightweight daily cream that keeps hair manageable, hydrated, and naturally luminous without greasiness.",
  },
];

const guides = [
  {
    title: "How to Fix a Dry or Congested Scalp",
    product: "Hair Growth & Scalp Treatment Oil",
    desc: "A step-by-step protocol for resetting your scalp health in 2 weeks.",
  },
  {
    title: "Building a Weekly Hair Growth Routine",
    product: "Full Range",
    desc: "A practical 7-day plan combining Siden products for maximum growth stimulation.",
  },
  {
    title: "How to Choose Between Hair Butter, Cream, and Oil",
    product: "All Products",
    desc: "Not sure which formula fits your hair? This guide maps each product to your specific need.",
  },
  {
    title: "Signs Your Scalp Needs More Attention Than Your Strands",
    product: "Scalp Treatment Oil",
    desc: "Learn the warning signs of a congested scalp — and how to reverse the damage.",
  },
];

function ResourcesPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <div className="min-h-screen bg-[#F7F1E8]">
      <div className="relative bg-[#0B3D36] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={productOilImg}
            alt="Siden Hair Oil"
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B3D36]/70 to-[#0B3D36]" />
        </div>
        <div className="relative z-10 py-20 text-center px-4">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-2">
            Guidance
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            Resources
          </h1>
          <p className="text-white/70 mt-3 text-base max-w-lg mx-auto">
            Find the right routine for your hair concern.
          </p>
        </div>
      </div>

      {/* Concerns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-8">
          Match Your Concern to Your Product
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {concerns.map((c) => (
            <div
              key={c.concern}
              className="bg-white border border-gray-100 rounded-sm p-5"
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="font-['Playfair_Display'] text-base font-semibold text-[#0B3D36] mb-1">
                {c.concern}
              </h3>
              <p className="text-xs text-[#C1502E] font-semibold mb-2">
                → {c.product}
              </p>
              <p className="text-sm text-gray-600">{c.description}</p>
              <button
                onClick={() => {
                  setPage("products");
                  window.scrollTo({ top: 0 });
                }}
                className="mt-4 text-xs text-[#0B3D36] font-semibold hover:text-[#C1502E] transition-colors cursor-pointer underline"
              >
                Shop this product →
              </button>
            </div>
          ))}
        </div>

        {/* Guides */}
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-8">
          Hair Care Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {guides.map((g) => (
            <div
              key={g.title}
              className="bg-white border border-gray-100 rounded-sm p-6 flex gap-4"
            >
              <div className="w-8 h-8 rounded-full bg-[#C9A227]/20 flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen size={16} className="text-[#C9A227]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0B3D36] text-sm mb-1">
                  {g.title}
                </h3>
                <p className="text-xs text-gray-500 mb-2">{g.desc}</p>
                <span className="text-xs text-[#C1502E] font-medium">
                  Recommends: {g.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page: Comparison & Glossary ──────────────────────────────────────────────

const comparisonRows = [
  {
    feature: "Ingredients",
    siden: "100% Natural oils, butters, vitamins & herbs",
    drugstore: "Often synthetic fillers, silicones, sulphates",
  },
  {
    feature: "Caffeine / Harsh Additives",
    siden: "None — completely caffeine-free",
    drugstore: "Frequently present in stimulant shampoos & tonics",
  },
  {
    feature: "Scalp-Targeted Formulas",
    siden: "Every product addresses scalp health directly",
    drugstore: "Mostly strand-focused — scalp is secondary",
  },
  {
    feature: "Dermatologically Tested",
    siden: "Yes — every Siden formula is tested",
    drugstore: "Often untested or with vague claims",
  },
  {
    feature: "Pricing",
    siden: "Premium but affordable — ₦3,000–₦8,000",
    drugstore: "Cheap upfront, but poorer long-term results",
  },
];

const glossary = [
  {
    term: "Sulfate-Free",
    def: "Products formulated without harsh sulphates (like SLS/SLES) that strip natural oils from the hair and scalp, causing dryness and irritation.",
  },
  {
    term: "Scalp Buildup",
    def: "The accumulation of excess sebum, dead skin cells, and product residue on the scalp that clogs follicles and slows hair growth.",
  },
  {
    term: "Protein Treatment",
    def: "A conditioning treatment that temporarily fills gaps in the hair cuticle with protein (such as keratin or collagen) to reduce breakage and add strength.",
  },
  {
    term: "Hair Porosity",
    def: "Your hair's ability to absorb and retain moisture, determined by the cuticle structure. Low porosity resists moisture; high porosity absorbs but loses it quickly.",
  },
  {
    term: "Hairfood",
    def: "A nourishing hair and scalp product — typically a butter or cream — that delivers vitamins, minerals, and fatty acids to feed hair follicles and promote growth.",
  },
];

function ComparisonPage() {
  const [tab, setTab] = useState<"comparison" | "glossary">("comparison");

  return (
    <div className="min-h-screen bg-[#F7F1E8]">
      <div className="relative bg-[#0B3D36] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroMainImg}
            alt="Siden Cosmetics natural hair care"
            className="w-full h-full object-cover object-top opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B3D36]/80 to-[#0B3D36]" />
        </div>
        <div className="relative z-10 py-20 text-center px-4">
          <p className="text-[#C9A227] text-sm font-semibold uppercase tracking-widest mb-2">
            Educate
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white">
            Comparison & Glossary
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tabs */}
        <div className="flex border-b-2 border-gray-200 mb-10">
          {(["comparison", "glossary"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-3 text-sm font-semibold capitalize transition-colors cursor-pointer ${
                tab === t
                  ? "text-[#0B3D36] border-b-2 border-[#C9A227] -mb-0.5"
                  : "text-gray-500 hover:text-[#0B3D36]"
              }`}
            >
              {t === "comparison" ? "Siden vs. Drugstore" : "Glossary"}
            </button>
          ))}
        </div>

        {tab === "comparison" && (
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-6">
              Siden Cosmetics vs. Typical Drugstore Products
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#0B3D36] text-white">
                    <th className="text-left px-5 py-4 font-semibold">
                      Feature
                    </th>
                    <th className="text-left px-5 py-4 font-semibold text-[#C9A227]">
                      Siden Cosmetics
                    </th>
                    <th className="text-left px-5 py-4 font-semibold text-white/70">
                      Typical Drugstore
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={i % 2 === 0 ? "bg-white" : "bg-[#F7F1E8]"}
                    >
                      <td className="px-5 py-4 font-medium text-[#0B3D36]">
                        {row.feature}
                      </td>
                      <td className="px-5 py-4 text-[#0B3D36]">
                        <span className="flex items-start gap-2">
                          <Check
                            size={14}
                            className="text-[#C9A227] mt-0.5 shrink-0"
                          />
                          {row.siden}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-500">
                        {row.drugstore}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "glossary" && (
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#0B3D36] mb-6">
              Hair Care Glossary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {glossary.map((g) => (
                <div
                  key={g.term}
                  className="bg-white border border-gray-100 rounded-sm p-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-[#C9A227]" />
                    <h3 className="font-['Playfair_Display'] text-base font-semibold text-[#0B3D36]">
                      {g.term}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {g.def}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>("cart");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Load Paystack script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + qty } : i,
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== id));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.product.id === id ? { ...i, qty } : i)),
      );
    }
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const navigate = (p: Page) => {
    setPage(p);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // If in checkout flow, show separate views
  if (cartOpen && checkoutStep === "form") {
    return (
      <div className="font-['Nunito_Sans']">
        <Header
          currentPage={page}
          setPage={navigate}
          cartCount={cartCount}
          onCartOpen={() => {
            setCheckoutStep("cart");
          }}
        />
        <CheckoutPage
          cart={cart}
          onBack={() => setCheckoutStep("cart")}
          onConfirm={() => setCheckoutStep("confirmation")}
        />
        <WhatsAppWidget />
      </div>
    );
  }

  if (cartOpen && checkoutStep === "confirmation") {
    return (
      <div className="font-['Nunito_Sans']">
        <Header
          currentPage={page}
          setPage={navigate}
          cartCount={0}
          onCartOpen={() => {}}
        />
        <ConfirmationPage
          onContinue={() => {
            setCart([]);
            setCartOpen(false);
            setCheckoutStep("cart");
            navigate("home");
          }}
        />
        <WhatsAppWidget />
      </div>
    );
  }

  return (
    <div className="font-['Nunito_Sans'] min-h-screen bg-[#F7F1E8]">
      <Header
        currentPage={page}
        setPage={navigate}
        cartCount={cartCount}
        onCartOpen={() => {
          setCartOpen(true);
          setCheckoutStep("cart");
        }}
      />

      <main>
        {page === "home" && (
          <HomePage
            setPage={navigate}
            onAddToCart={addToCart}
            onViewDetail={setSelectedProduct}
          />
        )}
        {page === "products" && (
          <ProductsPage
            onAddToCart={addToCart}
            onViewDetail={setSelectedProduct}
          />
        )}
        {page === "about" && <AboutPage />}
        {page === "faq" && <FaqPage />}
        {page === "blog" && <BlogPage />}
        {page === "resources" && <ResourcesPage setPage={navigate} />}
        {page === "comparison" && <ComparisonPage />}
      </main>

      <Footer setPage={navigate} />

      {/* Cart Drawer */}
      {cartOpen && checkoutStep === "cart" && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onCheckout={() => setCheckoutStep("form")}
        />
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p, qty) => {
            addToCart(p, qty);
            setSelectedProduct(null);
          }}
        />
      )}

      <WhatsAppWidget />
    </div>
  );
}
