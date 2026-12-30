"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function PaymentSuccessPage() {
  const [verifying, setVerifying] = useState(true);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const sessionId = new URLSearchParams(window.location.search).get(
          "session_id"
        );

        if (!sessionId) {
          throw new Error("Payment session was not found");
        }

        const { data: tokenData, error } = await authClient.token();

        if (error || !tokenData?.token) {
          throw new Error("Please sign in to verify your payment");
        }

        const response = await fetch(
          `${API_URL}/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          }
        );

        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(responseData.message || "Payment verification failed");
        }

        setVerified(true);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Payment verification failed"
        );
      } finally {
        setVerifying(false);
      }
    };

    verifyPayment();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto mb-5 h-20 w-20 text-green-500" />

        <h1 className="text-3xl font-bold text-gray-900">
          Payment Successful!
        </h1>

        <p className="mt-3 text-gray-500">
          Your payment has been completed successfully.
          Thank you for using FixMate!
        </p>

        {verifying && (
          <p className="mt-3 text-sm text-gray-400">
            Updating your booking payment status...
          </p>
        )}

        {verified ? (
          <Link
            href="/dashboard/customer/bookings"
            className="mt-8 inline-block w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            View My Bookings
          </Link>
        ) : (
          <p className="mt-8 rounded-lg bg-gray-200 px-6 py-3 font-semibold text-gray-500">
            {verifying ? "Verifying payment..." : "Payment verification failed"}
          </p>
        )}

        <Link
          href="/"
          className="mt-4 inline-block text-sm text-gray-500 hover:text-blue-600"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
