"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Lock } from "lucide-react";
import { FaCcMastercard, FaCcStripe, FaCcVisa } from "react-icons/fa";
import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";
import { startCheckout, type SlotRequest } from "@/services/bookings";
import { formatPrice } from "@/lib/utils";

// Who is booking + the "Pay" button
export default function PayButton({ slot, amount }: { slot: SlotRequest; amount: number }) {
  const router = useRouter();
  const { user } = useAuth();
  const [isPaying, setIsPaying] = useState(false);

  async function handlePay() {
    setIsPaying(true);
    try {
      const { url } = await startCheckout(slot);
      router.push(url); // real version: Stripe's payment page
    } catch (error) {
      toast.error((error as Error).message);
      setIsPaying(false);
    }
  }

  return (
    <div className="rounded-box border border-base-300 bg-base-200 p-5 sm:p-6">
      <h2 className="text-lg font-bold">Booking for</h2>
      {user ? (
        <div className="mt-3 rounded-xl bg-base-100 p-4 text-sm">
          <p className="font-semibold">{user.name}</p>
          <p className="text-base-content/60">{user.email}</p>
        </div>
      ) : (
        <div className="skeleton mt-3 h-16 w-full" />
      )}

      <h2 className="mt-6 text-lg font-bold">Payment</h2>
      <p className="mt-1 text-sm text-base-content/70">
        You will pay on Stripe&apos;s secure page. We never see or store your card number.
      </p>
      <div className="mt-3 flex gap-3 text-4xl text-base-content/60">
        <FaCcStripe />
        <FaCcVisa />
        <FaCcMastercard />
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handlePay}
        disabled={isPaying}
        className="btn btn-primary btn-lg mt-6 w-full"
      >
        {isPaying ? (
          <>
            <span className="loading loading-spinner" /> Checking your slot...
          </>
        ) : (
          <>
            <Lock size={18} /> Pay {formatPrice(amount)}
          </>
        )}
      </motion.button>

      <p className="mt-3 text-center text-xs text-base-content/50">
        Test mode: no real money is taken.
      </p>
    </div>
  );
}
