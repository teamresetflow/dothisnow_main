import { Check, Crown, X, CreditCard } from "lucide-react";
import { useState } from "react";

const initialPlans = [
  {
    id: 1,
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      "Basic health tracking",
      "5 health programs",
      "Daily reminders",
      "Weekly reports",
    ],
    current: true,
  },
  {
    id: 2,
    name: "Premium",
    price: "$9.99",
    period: "per month",
    features: [
      "Unlimited health programs",
      "AI health coach",
      "Advanced analytics",
      "Custom reminders",
      "Export reports",
      "Priority support",
      "Device sync",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Family",
    price: "$19.99",
    period: "per month",
    features: [
      "Everything in Premium",
      "Up to 5 family members",
      "Shared programs",
      "Family dashboard",
      "Care coordination",
    ],
  },
];

export default function Plans() {
  const [plans, setPlans] = useState(initialPlans);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleUpgrade = (plan) => {
    if (!plan.current) {
      setSelectedPlan(plan);
    }
  };

  const confirmUpgrade = () => {
    setPlans(plans.map(p => ({ ...p, current: p.id === selectedPlan.id })));
    setSelectedPlan(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Subscription Plans</h1>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-6">
          <div className="text-[18px] font-medium">Current Plan</div>
          <div className="mt-2 text-white/70">
            You are currently on the {plans.find(p => p.current)?.name} plan
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-[24px] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)] ${
              plan.popular
                ? "bg-gradient-to-br from-orange-500/75 to-orange-400/75"
                : "bg-white/3 backdrop-blur-xl"
            }`}
          >
            {plan.popular && (
              <div className="mb-4 flex items-center gap-2">
                <Crown size={20} />
                <span className="text-sm font-semibold">Most Popular</span>
              </div>
            )}
            <div className="text-[24px] font-semibold">{plan.name}</div>
            <div className="mt-4">
              <span className="text-[42px] font-bold">{plan.price}</span>
              <span className="text-white/70">/{plan.period}</span>
            </div>
            <button
              onClick={() => handleUpgrade(plan)}
              disabled={plan.current}
              className={`mt-6 w-full rounded-full py-3 font-medium transition ${
                plan.current
                  ? "bg-white/10 text-white/50 cursor-not-allowed"
                  : plan.popular
                  ? "bg-white text-orange-500 hover:bg-white/90"
                  : "bg-gradient-to-r from-orange-500/75 to-orange-400/75 text-white hover:brightness-105"
              }`}
            >
              {plan.current ? "Current Plan" : "Upgrade"}
            </button>
            <div className="mt-6 space-y-3">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check size={18} className={plan.popular ? "text-white" : "text-green-400"} />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <UpgradeModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onConfirm={confirmUpgrade}
        />
      )}
    </div>
  );
}









function UpgradeModal({ plan, onClose, onConfirm }) {
  const [paymentMethod, setPaymentMethod] = useState("card");

  const handleConfirm = () => {
    onConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-[24px] bg-black/90 backdrop-blur-xl border border-white/10 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[24px] font-semibold">Upgrade to {plan.name}</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-400/20 border border-orange-500/30 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold">{plan.name} Plan</span>
              {plan.popular && (
                <div className="flex items-center gap-1 text-sm">
                  <Crown size={16} />
                  <span>Popular</span>
                </div>
              )}
            </div>
            <div className="text-[32px] font-bold">
              {plan.price}
              <span className="text-base font-normal text-white/70">/{plan.period}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-3">What's included:</h3>
            <div className="space-y-2">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 text-sm text-white/80">
                  <Check size={16} className="text-green-400 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-3">Payment Method</h3>
            <div className="space-y-2">
              <button
                onClick={() => setPaymentMethod("card")}
                className={`w-full flex items-center gap-3 rounded-lg p-4 transition ${
                  paymentMethod === "card"
                    ? "bg-orange-500/20 border-2 border-orange-500"
                    : "bg-white/5 border-2 border-white/10 hover:bg-white/10"
                }`}
              >
                <CreditCard size={20} />
                <div className="text-left">
                  <div className="font-medium">Credit Card</div>
                  <div className="text-xs text-white/60">Visa, Mastercard, Amex</div>
                </div>
              </button>
              <button
                onClick={() => setPaymentMethod("paypal")}
                className={`w-full flex items-center gap-3 rounded-lg p-4 transition ${
                  paymentMethod === "paypal"
                    ? "bg-orange-500/20 border-2 border-orange-500"
                    : "bg-white/5 border-2 border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="h-5 w-5 rounded bg-blue-500 flex items-center justify-center text-xs font-bold">
                  P
                </div>
                <div className="text-left">
                  <div className="font-medium">PayPal</div>
                  <div className="text-xs text-white/60">Fast and secure</div>
                </div>
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 rounded-full border border-white/10 py-3 font-medium hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 py-3 font-medium text-white hover:brightness-105"
            >
              Confirm Upgrade
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
