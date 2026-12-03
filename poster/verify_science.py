"""Independent checks on the poster's quantitative claims (standard library only)."""
import math

rho = 0.1
mu = rho / 2
balanced_density = 0.5
# Derive from the general DQI semicircle law, independently of the TikZ curve.
dqi = (math.sqrt(mu * (1 - balanced_density))
       + math.sqrt(balanced_density * (1 - mu))) ** 2
prange = balanced_density + rho * (1 - balanced_density)
exact_example = 0.5 + math.sqrt(19) / 20
assert math.isclose(dqi, exact_example, rel_tol=1e-12)
assert round(100 * dqi, 1) == 71.8
assert math.isclose(prange, 0.55)
for i in range(101):
    x = i / 100
    curve = 0.5 + 0.5 * math.sqrt(2 * x - x * x)
    assert 0.5 <= curve <= 1
    assert curve + 1e-12 >= 0.5 + x / 2
print(f'Balanced asymptotic OPI at n/p={rho}: DQI={dqi:.10f}, Prange={prange:.10f}')
print('Semicircle-law substitution and curve bounds verified.')

# The revised poster highlights the maximum quality gap instead of rho=0.1.
rho_star = 1 - 1 / math.sqrt(2)
mu_star = rho_star / 2
dqi_star = (math.sqrt(mu_star * (1 - balanced_density))
            + math.sqrt(balanced_density * (1 - mu_star))) ** 2
prange_star = balanced_density + rho_star * (1 - balanced_density)
gap = dqi_star - prange_star
assert math.isclose(dqi_star, (1 + 1 / math.sqrt(2)) / 2)
assert math.isclose(prange_star, 1 - 1 / (2 * math.sqrt(2)))
assert math.isclose(gap, (math.sqrt(2) - 1) / 2)
assert round(100 * dqi_star, 1) == 85.4
assert round(100 * prange_star, 1) == 64.6
assert round(100 * gap, 1) == 20.7
# The difference is strictly concave; its stationary point is the maximum.
gap_derivative = (1 - rho_star) / (2 * math.sqrt(2 * rho_star - rho_star ** 2)) - 0.5
assert abs(gap_derivative) < 1e-12
print(f'Maximum gap at n/p={rho_star:.6f}: DQI={dqi_star:.10f}, Prange={prange_star:.10f}, gap={100*gap:.6f} percentage points')
