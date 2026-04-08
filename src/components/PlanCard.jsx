import React from "react";

function PlanCard({ plan, subscribe }) {
  return (
    <div className="card">
      <h3>{plan.name}</h3>
      <h2>{plan.price}</h2>

      <ul>
        {plan.features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>

      <button onClick={() => subscribe(plan)}>
        Subscribe
      </button>
    </div>
  );
}

export default PlanCard;