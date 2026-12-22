# Discrete Probability Distributions

An interactive educational web application for an undergraduate AIML laboratory to explore discrete probability distributions.

## Modules

1. **Binomial Distribution** *(Implemented)*
   - Interactive parameters for number of trials ($n \in [1, 100]$, default `20`) and probability of success ($p \in [0, 1]$, default `0.35`), with live input validation and selected-value display
   - Binomial PMF calculator for $k$ ($0 \le k \le n$) with validation, mathematical expression $P(X=k) = C(n,k)\,p^k\,(1-p)^{n-k}$, and plain-language interpretation
   - Binomial CDF calculator displaying $P(X \le k)$ and $P(X > k) = 1 - P(X \le k)$ with explanation
   - Summary statistic cards: Mean ($np$), Variance ($np(1-p)$), Standard Deviation ($\sqrt{np(1-p)}$), Second Moment $E[X^2]$ ($\text{Variance} + \text{Mean}^2$), and Skewness ($\frac{1-2p}{\sqrt{np(1-p)}}$)
   - Cumulative probabilities: $P(X \le k)$ and $P(X \ge k)$
   - Interactive SVG Probability Mass Function (PMF) bar chart for $X = 0, \dots, n$ with a vertical dashed mean reference line and hover tooltip
2. **Poisson Distribution** *(Planned / Placeholder)*
3. **Geometric Distribution** *(Planned / Placeholder)*

## Project Structure

- `index.html` — Application layout, navigation (`Home`, `Binomial`, `Poisson`, `Geometric`), and views
- `styles.css` — Styling for the layout, controls, statistics, and chart
- `app.js` — Client-side routing, Binomial PMF calculations, and SVG chart rendering

## Running Locally

Open `index.html` directly in a web browser, or serve the directory with a static file server:

```bash
python3 -m http.server 8000
```
