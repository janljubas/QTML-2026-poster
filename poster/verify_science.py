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
