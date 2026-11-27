
import { api } from "./client";

/* =====================================================
   TYPES
===================================================== */

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface RazorpayPaymentFailure {
  error: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
}


export type PaymentOrderResponse =
  | {
      // Free booking — no Razorpay order is created.
      paymentRequired: false;
      booking?: {
        id: string;
      };
      message?: string;
      guestCount?: number;
    }
  | {
      // Paid booking — Razorpay order is created.
      paymentRequired: true;
      paymentId: string;
      order: RazorpayOrder;
      customer: {
        name?: string | null;
        email?: string | null;
        contact?: string | null;
      };
      bite: {
        id: string;
        title: string;
        countryCode: string;
      };
      guestCount: number;
      reservationExpiresAt: string;
      keyId: string;
    };

export interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;

  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };

  theme?: {
    color?: string;
  };

  handler: (response: RazorpayPaymentResponse) => void;

  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;

  on: (
    event: "payment.failed",
    callback: (response: RazorpayPaymentFailure) => void
  ) => void;
}

declare global {
  interface Window {
    Razorpay?: new (
      options: RazorpayCheckoutOptions
    ) => RazorpayInstance;
  }
}

/* =====================================================
   LOAD RAZORPAY SDK
===================================================== */

const RAZORPAY_SCRIPT_URL =
  "https://checkout.razorpay.com/v1/checkout.js";

let razorpayScriptPromise: Promise<boolean> | null = null;

async function loadRazorpay(): Promise<boolean> {
  if (typeof window === "undefined") return false;

  if (window.Razorpay) return true;

  if (razorpayScriptPromise) {
    return razorpayScriptPromise;
  }

  razorpayScriptPromise = new Promise<boolean>((resolve) => {
    const existingScript = document.querySelector(
      `script[src="${RAZORPAY_SCRIPT_URL}"]`
    ) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener(
        "load",
        () => resolve(Boolean(window.Razorpay)),
        { once: true }
      );

      existingScript.addEventListener(
        "error",
        () => resolve(false),
        { once: true }
      );

      // The script may already have loaded.
      if (window.Razorpay) resolve(true);

      return;
    }

    const script = document.createElement("script");

    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;

    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });

  const loaded = await razorpayScriptPromise;

  if (!loaded) {
    razorpayScriptPromise = null;
  }

  return loaded;
}

/* =====================================================
   OPEN RAZORPAY CHECKOUT
===================================================== */

async function openCheckout(params: {
  order: RazorpayOrder;
  key: string;

  customer?: {
    name?: string | null;
    email?: string | null;
    contact?: string | null;
  };

  description: string;

  onSuccess: (response: RazorpayPaymentResponse) => void | Promise<void>;

  onFailure?: (response: RazorpayPaymentFailure) => void;

  onDismiss?: () => void;
}): Promise<void> {
  const loaded = await loadRazorpay();

  if (!loaded || !window.Razorpay) {
    throw new Error(
      "Unable to load Razorpay. Please try again."
    );
  }

  const checkout = new window.Razorpay({
    key: params.key,
    amount: params.order.amount,
    currency: params.order.currency,
    name: "BYOBite",
    description: params.description,
    order_id: params.order.id,

    prefill: {
      name: params.customer?.name ?? undefined,
      email: params.customer?.email ?? undefined,
      contact: params.customer?.contact ?? undefined,
    },

    theme: {
      color: "#7C3AED",
    },

    handler: (response) => {
      void params.onSuccess(response);
    },

    modal: {
      ondismiss: () => {
        params.onDismiss?.();
      },
    },
  });

  checkout.on("payment.failed", (response) => {
    params.onFailure?.(response);
  });

  checkout.open();
}

/* =====================================================
   BACKEND API METHODS
===================================================== */

async function createPaymentOrder(
  payload: {
    biteId: string;
    guestCount: number;
  },
  token: string
): Promise<PaymentOrderResponse> {
  return api.post<PaymentOrderResponse>(
    "/payments/orders",
    payload,
    token
  );
}

async function verifyPayment(
  payload: RazorpayPaymentResponse,
  token: string
) {
  return api.post(
    "/payments/verify",
    payload,
    token
  );
}

async function reportPaymentFailure(
  orderId: string,
  token: string
) {
  return api.post(
    `/payments/${encodeURIComponent(orderId)}/failure`,
    undefined,
    token
  );
}

/* =====================================================
   PUBLIC PAYMENT API
===================================================== */

export const paymentsApi = {
  loadRazorpay,
  openCheckout,
  createPaymentOrder,
  verifyPayment,
  reportPaymentFailure,
};
