# Discrete & Continuous Probability Distributions

An interactive web application and Python notebook collection for exploring probability theory, statistical distributions, hypothesis testing, regression, and time series analysis.

Repository: https://github.com/Eshhn/probability-distributions

## Interactive Web Application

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

### Continuous Probability Distributions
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

## Python Notebooks (`notebooks/`)

- `notebooks/1_probability_and_bayes_theorem.ipynb` — Classical & empirical probability, addition/multiplication rules, Law of Large Numbers simulation, and Bayes' Theorem
- `notebooks/2_discrete_probability_distributions.ipynb` — Binomial, Poisson, and Geometric PMF/moments analysis and Monte Carlo simulations
- `notebooks/3_continuous_distributions_and_clt.ipynb` — Normal and Exponential distributions, memoryless property, and Central Limit Theorem simulation
- `notebooks/4_least_squares_curve_fitting.ipynb` — Linear, quadratic, exponential, and power curve fitting via Least Squares with $R^2$ evaluation
- `notebooks/5_correlation_and_regression.ipynb` — Pearson correlation, Spearman rank correlation, and linear regression lines
- `notebooks/6_sampling_z_test_confidence_intervals.ipynb` — Sampling distributions, standard error convergence, confidence intervals, and Z-tests
- `notebooks/7_t_test_and_chi_square.ipynb` — One-sample, two-sample, and paired t-tests, plus Chi-square goodness-of-fit and independence tests
- `notebooks/8_time_series_analysis_arma.ipynb` — Additive decomposition, Moving Average & Holt-Winters smoothing, ADF stationarity test, and ARIMA forecasting
- `notebooks/Case_Study_1_Student_Performance.ipynb` — Student performance analysis using Z-test, Welch t-test, Chi-square, correlation, and linear regression
- `notebooks/Case_Study_2_Spam_Detection.ipynb` — Spam detection using Bayes' Theorem, Multinomial Naive Bayes, and classification metrics
- `notebooks/Case_Study_3_Stock_Market_Forecasting.ipynb` — Stock market log returns, ADF stationarity test, and ARIMA(1,1,1) forecasting
- `notebooks/Case_Study_4_Quality_Control.ipynb` — Manufacturing quality control using Normal tolerance limits and one-sample t-test
- `notebooks/Case_Study_5_COVID19_Analysis.ipynb` — Epidemic data analysis using Bayesian updating, two-sample t-test, and quadratic trend fitting

## UI & Features
- **Dark Mode Toggle**: Switch between Light and Dark themes in the header (`localStorage`-persisted)
- **Readable Mathematical Notation**: Stacked numerator/denominator fractions and formatted formulas across all modules

## Project Structure

- `index.html` — Application layout, navigation (`Home`, `Binomial`, `Poisson`, `Geometric`, `Normal`, `Exponential`, `CLT`), and module views
- `styles.css` — Light/dark theme variables, stacked fraction styling, responsive cards, and chart styles
- `app.js` — Client-side routing, statistical calculations, input validation, dark mode persistence, and SVG chart rendering
- `notebooks/` — Standalone Jupyter notebooks for probability, statistics, and time series analysis

## Running Locally

Open `index.html` directly in a web browser, or serve the directory with a static file server:

```bash
python3 -m http.server 8000
```
