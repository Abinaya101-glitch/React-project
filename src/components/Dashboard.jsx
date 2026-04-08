import React from "react";

function Dashboard({ plan, changePlan }) {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="active-card">
        <h3>Active Plan</h3>
        <h2>{plan.name}</h2>
        <p>{plan.price}</p>

        <ul>
          {plan.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>

        <button onClick={changePlan}>
          Change Plan
        </button>
      </div>
    </div>
  );
}

export default Dashboard;