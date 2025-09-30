Road Trip Calculator
====================

Estimate travel time, fuel usage, fuel cost, and CO₂ emissions for a road trip. Built as a custom calculator project using HTML, CSS (Flexbox), and vanilla JavaScript.

Features
--------
- Units toggle (Imperial: miles/gal, Metric: km/L)
- Recalculates instantly on any input change
- Flexbox layout and responsive design
- Dynamic header theme based on trip fuel cost

Inputs
------
- Units (select)
- Distance
- Average speed
- Vehicle efficiency
- Fuel price

Results
-------
- Travel time
- Fuel used
- Fuel cost
- CO₂ emitted (approx.)

Run locally
-----------
Any static server works. Options:

- VS Code: install the "Live Server" extension and click "Go Live" on `index.html`.
- Python 3 (built-in on macOS): from this folder run: `python3 -m http.server 5500` and open http://localhost:5500/index.html in your browser.

Notes
-----
- Emissions factors used: 8.887 kg CO₂ per US gallon; 2.349 kg CO₂ per liter.
- Calculations are estimates only.
