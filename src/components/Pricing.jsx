import React from "react";
import PlanCard from "./PlanCard";

const plans = [
  {
    name: "Free",
    price: "₹0",
    features: ["Basic Access", "Limited Features"]
  },
  {
    name: "Pro",
    price: "₹499",
    features: ["Full Access", "Priority Support"]
  },
  {
    name: "Premium",
    price: "₹999",
    features: ["All Features", "24/7 Support", "Best Experience"]
  }
];

function Pricing({ subscribe }) {
  return (
    <div className="pricing">
      <h2>Choose Your Plan</h2>

      <div className="plan-container">
        {plans.map((plan, index) => (
          <PlanCard key={index} plan={plan} subscribe={subscribe} />
        ))}
      </div>
    </div>
  );
}

export default Pricing;