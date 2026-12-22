# Discrete & Continuous Probability Distributions

An interactive educational web application for exploring discrete and continuous probability distributions and their industry applications.

Repository: https://github.com/Eshhn/probability-distributions

## Modules

### Discrete Probability Distributions
1. **Binomial Distribution**
   - Interactive parameters for number of trials ($n \in [1, 100]$) and success probability ($p \in [0, 1]$) with live validation
   - PMF & CDF calculators ($P(X=k)$, $P(X \le k)$, $P(X \ge k)$, $P(X > k)$) with plain-language interpretation
   - Summary statistics: Mean, Variance, Standard Deviation, Second Moment $E[X^2]$, and Skewness
   - Interactive SVG PMF bar chart for $X = 0, \dots, n$ with a vertical dashed mean line, click-to-select $k$, and hover tooltip
2. **Poisson Distribution**
   - Interactive parameters for average rate ($\lambda \in [0.1, 50]$) and target event count ($k \in [0, 100]$)
   - PMF & CDF calculators ($P(X=k)$, $P(X \le k)$, $P(X > k)$) and summary statistics
   - Interactive SVG PMF bar chart with vertical dashed mean line and hover tooltip
3. **Geometric Distribution**
   - Interactive parameters for success probability ($p \in (0, 1]$) and trial of first success ($k \in [1, 100]$)
   - PMF & CDF calculators ($P(X=k)$, $P(X \le k)$, $P(X > k)$) and summary statistics
   - Interactive SVG PMF bar chart with vertical dashed mean line and hover tooltip

### Continuous Probability Distributions: Industry Applications
1. **Normal Distribution — Manufacturing Quality Control**
   - Interactive inputs for $\mu$, $\sigma$, Lower Specification Limit (LSL), Upper Specification Limit (USL), and selected diameter $x$
   - Computes $f(x)$, $P(\text{LSL} \le X \le \text{USL})$, $P(X < \text{LSL})$, $P(X > \text{USL})$, and expected defect percentage
   - Dynamic SVG bell curve shading acceptable and defective regions in distinct colors
2. **Exponential Distribution — Cloud Request Inter-arrival Time**
   - Interactive inputs for Poisson arrival rate $\lambda$ (requests/min) and thresholds $t_1, t_2$ (seconds) with automatic unit conversion
   - Computes mean ($1/\lambda$), variance ($1/\lambda^2$), $P(T \le t)$, $P(T > t)$, and conditional survival $P(T > t_2 \mid T > t_1)$ with memoryless property explanation
   - Dynamic SVG density curve with shaded regions
3. **Central Limit Theorem — Warehouse Processing Time**
   - Interactive inputs for population mean $\mu$, population standard deviation $\sigma$, batch sample size $n$, and target batch mean $\bar{x}$
   - Computes standard error ($\sigma/\sqrt{n}$), Z-score, $P(\bar{X} \le \bar{x})$, and $P(\bar{X} > \bar{x})$
   - Dynamic SVG sampling distribution curve with shaded probability regions

## UI & Features
- **Dark Mode Toggle**: Switch between Light and Dark themes in the header (`localStorage`-persisted)
- **Readable Mathematical Notation**: Stacked numerator/denominator fractions and formatted formulas across all modules

## Project Structure

- `index.html` — Application layout, navigation (`Home`, `Binomial`, `Poisson`, `Geometric`, `Normal`, `Exponential`, `CLT`), and module views
- `styles.css` — Light/dark theme variables, stacked fraction styling, responsive cards, and chart styles
- `app.js` — Client-side routing, statistical calculations, input validation, dark mode persistence, and SVG chart rendering

## Running Locally

Open `index.html` directly in a web browser, or serve the directory with a static file server:

```bash
python3 -m http.server 8000
```
