const functions = require('firebase-functions');
const express = require('express');
const app = express();
app.use(express.json());

app.post('/generateItinerary', async (req, res) => {
  const { destination, budget, days, theme } = req.body;
  // For prototype, return mock response (Gemini integration can be added here)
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
  res.json(mockItinerary(destination, days, theme, budget));
});

exports.api = functions.https.onRequest(app);