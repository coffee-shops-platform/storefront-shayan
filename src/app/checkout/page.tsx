"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCheck, FaCoffee } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { useCart } from "@/context/CartContext";
import { useShopConfig } from "@/context/ShopConfigContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatMoney } from "@/lib/format";
import { fadeUp } from "@/lib/motion";
import type { StoreOrder } from "@/types/api";

const PHONE_PATTERN = /^\+?[0-9][0-9 ()\-/]{4,}$/;

interface FormErrors {
  name?: string;
  phone?: string;
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const config = useShopConfig();
  const { t } = useLanguage();
  const currency = config?.shop.settings.currency ?? "$";
  const orderingEnabled = config?.features.ordering ?? false;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<StoreOrder | null>(null);

  // One idempotency key per distinct cart: retries after a network failure
  // reuse it (no double order), while a changed cart gets a fresh key.
  const cartSignature = useMemo(
    () => items.map((i) => `${i.productId}:${i.qty}`).join("|"),
    [items],
  );
  const [idempotencyKey, setIdempotencyKey] = useState("");
  useEffect(() => {
     
    setIdempotencyKey(crypto.randomUUID());
  }, [cartSignature]);

  function validate(): boolean {
    const next: FormErrors = {};
    if (!name.trim()) next.name = t("checkout.nameRequired");
    if (!PHONE_PATTERN.test(phone.trim())) next.phone = t("checkout.phoneInvalid");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || !validate()) return;
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
          customer: {
            name: name.trim(),
            phone: phone.trim(),
            ...(notes.trim() ? { notes: notes.trim() } : {}),
          },
          idempotencyKey,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setOrder(json.data as StoreOrder);
        clear();
      } else {
        setServerError(json?.error?.message ?? t("checkout.failed"));
      }
    } catch {
      setServerError(t("checkout.failed"));
    } finally {
      setSubmitting(false);
    }
  }

  const inputClasses = (hasError?: boolean) =>
    `w-full rounded-xl border bg-white dark:bg-espresso px-4 py-3 text-sm font-sans
     text-espresso dark:text-cream placeholder:text-espresso/40 dark:placeholder:text-cream/40
     focus:outline-none transition-colors duration-200 ${
       hasError
         ? "border-red-400 focus:border-red-500"
         : "border-espresso/15 dark:border-cream/15 focus:border-caramel/60"
     }`;

  return (
    <div className="overflow-x-hidden bg-cream dark:bg-espresso-dark transition-colors duration-300">
      <Navbar />

      <header className="bg-espresso-gradient pt-28 pb-14 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-cream">
          {t("checkout.title")}
        </h1>
      </header>

      <main className="container py-12 min-h-[50vh]">
        {order ? (
          /* ── Success ── */
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-md card-organic p-8 text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-caramel/15 dark:bg-latte/10">
              <FaCheck className="text-2xl text-caramel dark:text-latte" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-espresso dark:text-cream">
              {t("checkout.successTitle")}
            </h2>
            <p className="mt-3 text-espresso/70 dark:text-cream/70">
              {t("checkout.successOrderNo")}
            </p>
            <p className="mt-1 font-serif text-4xl font-bold text-caramel dark:text-latte">
              #{order.orderNumber}
            </p>
            <p className="mt-4 text-sm text-espresso/60 dark:text-cream/60">
              {t("checkout.successHint")}
            </p>
            <Link
              href="/menu"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-caramel to-latte
                px-8 py-3 font-semibold text-cream hover:shadow-caramel transition-all duration-300"
            >
              <FaCoffee /> {t("checkout.backToMenu")}
            </Link>
          </motion.div>
        ) : !orderingEnabled ? (
          /* ── Ordering disabled (subscription) ── */
          <div className="mx-auto max-w-md rounded-2xl border border-latte/40 bg-parchment dark:bg-espresso px-6 py-8 text-center">
            <p className="font-medium text-espresso/80 dark:text-cream/80">
              {config?.notices.ordering ?? "Ordering is temporarily unavailable."}
            </p>
            <Link
              href="/menu"
              className="mt-4 inline-block text-sm font-semibold text-caramel dark:text-latte hover:underline"
            >
              {t("checkout.backToMenu")}
            </Link>
          </div>
        ) : items.length === 0 ? (
          /* ── Empty cart ── */
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-caramel/10 dark:bg-latte/10">
              <HiShoppingBag className="text-3xl text-caramel dark:text-latte" />
            </div>
            <p className="font-serif text-xl font-bold text-espresso dark:text-cream">
              {t("cart.empty")}
            </p>
            <p className="mt-2 text-sm text-espresso/60 dark:text-cream/60">
              {t("cart.emptyHint")}
            </p>
            <Link
              href="/menu"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-caramel to-latte
                px-8 py-3 font-semibold text-cream hover:shadow-caramel transition-all duration-300"
            >
              {t("cart.browseMenu")}
            </Link>
          </div>
        ) : (
          /* ── Checkout form + summary ── */
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card-organic p-6 lg:col-span-3"
            >
              <h2 className="mb-5 font-serif text-xl font-bold text-espresso dark:text-cream">
                {t("checkout.yourDetails")}
              </h2>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1.5 block text-sm font-medium text-espresso/80 dark:text-cream/80"
                  >
                    {t("checkout.name")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    placeholder={t("checkout.namePlaceholder")}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    className={inputClasses(!!errors.name)}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1.5 block text-sm font-medium text-espresso/80 dark:text-cream/80"
                  >
                    {t("checkout.phone")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={t("checkout.phonePlaceholder")}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className={inputClasses(!!errors.phone)}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="mb-1.5 block text-sm font-medium text-espresso/80 dark:text-cream/80"
                  >
                    {t("checkout.notes")}
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={3}
                    maxLength={500}
                    placeholder={t("checkout.notesPlaceholder")}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={inputClasses(false)}
                  />
                </div>
              </div>

              {serverError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400"
                >
                  {serverError}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={submitting ? undefined : { scale: 1.02 }}
                whileTap={submitting ? undefined : { scale: 0.98 }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full
                  bg-gradient-to-r from-caramel to-latte py-3.5 font-semibold text-cream
                  hover:shadow-caramel transition-all duration-300
                  disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <span
                      aria-hidden
                      className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream"
                    />
                    {t("checkout.placing")}
                  </>
                ) : (
                  <>
                    <FaCoffee />
                    {t("checkout.placeOrder")}
                  </>
                )}
              </motion.button>
            </form>

            {/* Summary */}
            <aside className="card-organic h-fit p-6 lg:col-span-2">
              <h2 className="mb-5 font-serif text-xl font-bold text-espresso dark:text-cream">
                {t("checkout.orderSummary")}
              </h2>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-baseline justify-between gap-3 text-sm"
                  >
                    <span className="text-espresso/80 dark:text-cream/80">
                      {item.name}{" "}
                      <span className="text-espresso/50 dark:text-cream/50">
                        × {item.qty}
                      </span>
                    </span>
                    <span className="whitespace-nowrap font-semibold text-espresso dark:text-cream">
                      {formatMoney(item.price * item.qty, currency)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-baseline justify-between border-t border-espresso/10 dark:border-cream/10 pt-4">
                <span className="font-medium text-espresso/70 dark:text-cream/70">
                  {t("checkout.total")}
                </span>
                <span className="font-serif text-2xl font-bold text-caramel dark:text-latte">
                  {formatMoney(subtotal, currency)}
                </span>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
