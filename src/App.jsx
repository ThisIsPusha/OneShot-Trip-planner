import React, { useState } from 'react';

export default function App() {
  const [destination, setDestination] = useState('Jaipur, India');
  const [budget, setBudget] = useState(10000);
  const [days, setDays] = useState(3);
  const [theme, setTheme] = useState('heritage');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);

  async function planTrip(e) {
    e.preventDefault();
    setLoading(true);
    setItinerary(null);
    try {
      const body = { destination, budget, days, theme };
      const res = await fetch('/api/generateItinerary', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      setItinerary(data);
    } catch (err) {
      console.error(err);
      setItinerary(mockItinerary(destination, days, theme, budget));
    } finally {
      setLoading(false);
    }
  }

  function mockItinerary(dest, days, theme, budget) {
    const perDayBudget = Math.round(budget / days);
    const daysArr = [];
    for (let i = 1; i <= days; i++) {
      daysArr.push({
        day: i,
        activities: [
          { name: `${theme} Spot ${i}A`, eta: '09:00', est_cost: Math.round(perDayBudget * 0.4) },
          { name: `${theme} Spot ${i}B`, eta: '13:00', est_cost: Math.round(perDayBudget * 0.35) },
          { name: `${theme} Cafe ${i}`, eta: '17:00', est_cost: Math.round(perDayBudget * 0.15) }
        ],
        transport_cost: Math.round(perDayBudget * 0.1)
      });
    }
    return { destination: dest, days: daysArr, total_budget: budget };
  }

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: 24 }}>
      <h1>OneShot — Personalized Trip Planner</h1>
      <form onSubmit={planTrip} style={{ marginBottom: 20 }}>
        <label>Destination<br />
          <input value={destination} onChange={e => setDestination(e.target.value)} style={{width:300}} />
        </label>
        <br /><br />
        <label>Budget (INR)<br />
          <input type="number" value={budget} onChange={e => setBudget(Number(e.target.value))} />
        </label>
        <br /><br />
        <label>Trip duration (days)<br />
          <input type="number" min={1} value={days} onChange={e => setDays(Number(e.target.value))} />
        </label>
        <br /><br />
        <label>Theme<br />
          <select value={theme} onChange={e => setTheme(e.target.value)}>
            <option value="heritage">Heritage</option>
            <option value="nightlife">Nightlife</option>
            <option value="adventure">Adventure</option>
          </select>
        </label>
        <br /><br />
        <button type="submit" disabled={loading}>{loading ? 'Planning...' : 'Plan Trip'}</button>
      </form>

      {itinerary && (
        <ItineraryView itinerary={itinerary} />
      )}

      {!itinerary && <p>Enter details and click "Plan Trip" to generate a sample itinerary.</p>}
    </div>
  );
}

function ItineraryView({ itinerary }) {
  return (
    <div>
      <h2>Itinerary for {itinerary.destination}</h2>
      <h3>Estimated Budget: ₹{itinerary.total_budget}</h3>
      {itinerary.days.map(d => (
        <div key={d.day} style={{border:'1px solid #ddd', padding:12, marginBottom:8}}>
          <strong>Day {d.day}</strong>
          <ul>
            {d.activities.map((a, idx) => (
              <li key={idx}>{a.eta} — {a.name} (est ₹{a.est_cost})</li>
            ))}
          </ul>
          <p>Transport estimate: ₹{d.transport_cost}</p>
        </div>
      ))}
      <div style={{marginTop:12}}>
        <button onClick={() => window.open('https://www.easemytrip.com/', '_blank')}>Book Now (Mock)</button>
        <button style={{marginLeft:10}} onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Shareable link copied'); }}>Copy Share Link</button>
      </div>
    </div>
  );
}