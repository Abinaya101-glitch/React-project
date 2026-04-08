import React, { useState, useEffect } from "react";
import Pricing from "./components/Pricing";
import Dashboard from "./components/Dashboard";

function App() {
  const [activePlan, setActivePlan] = useState(null);

  // Load saved plan
  useEffect(() => {
    const savedPlan = localStorage.getItem("plan");
    if (savedPlan) {
      setActivePlan(JSON.parse(savedPlan));
    }
  }, []);

  const subscribe = (plan) => {
    setActivePlan(plan);
    localStorage.setItem("plan", JSON.stringify(plan));
  };

  const changePlan = () => {
    setActivePlan(null);
    localStorage.removeItem("plan");
  };

  return (
    <div className="app">
      <h1>Subscription Based Product System</h1>

      {activePlan ? (
        <Dashboard plan={activePlan} changePlan={changePlan} />
      ) : (
        <Pricing subscribe={subscribe} />
      )}
    </div>
  );
}

export default App;