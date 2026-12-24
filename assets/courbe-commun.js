// Shared by the drawing and number versions of Le test de la courbe.
window.TRJ_COURBE = (function () {
  'use strict';

  // Drawing resolution is independent of the monthly examples.
  const N = 49;
  const STEP = 12 / (N - 1);
  const V_MAX = 15, V_MIN = -40;
  const monthOf = i => i * STEP;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // Frozen V0, set A v1.0 (Gasoyan et al., 2025). Positive L means weight lost.
  const END=[4.89,4.67,4.45,4.23,4.01,3.79,3.57,3.35,3.12,2.89,2.66,2.43,2.19,1.95,1.71,1.46,1.21,.95,.69,.42,.14,-.15,-.44,-.75,-1.07,-1.4,-1.75,-2.12,-2.51,-2.92,-3.37,-3.86,-4.4,-5,-5.7,-6.53,-7.58,-9.07,-11.91,5.12,5.36,5.6,5.83,6.07,6.31,6.55,6.79,7.02,7.26,7.5,7.74,7.98,8.21,8.45,8.69,8.93,9.17,9.4,9.64,9.88,10.16,10.47,10.78,11.09,11.41,11.72,12.03,12.34,12.66,12.97,13.28,13.59,13.91,14.22,14.53,14.84,15.23,15.68,16.14,16.59,17.05,17.5,17.95,18.41,18.86,19.32,19.77,20.36,21.07,21.8,22.54,23.31,24.12,24.98,25.91,26.95,28.16,29.63,31.62,35.28];
  const GROUPS=[39,21,16,11,13];
  // Estimated average path (% loss, months 0-12): Gasoyan Fig. 3B group curves weighted 1276/1908/3293 of 6,477, scaled so month 12 = 8.7% (factor 1.0108). Single digitisation: provisional.
  const AVG=[0,1.38,2.96,4.19,5.3,6.02,6.7,7.49,7.85,8.08,8.58,8.59,8.7];
  // Individual-style illustrative journeys (one possible set per seed). Endpoints: frozen Gasoyan set A (never move).
  // Month-6 position per line: on average 77% of its one-year result (= estimated average path, 6.7 of 8.7),
  // with person-to-person spread so that early and later change are only weakly related and lines can cross
  // (Angelopoulos et al., Obesity Pillars 2026: 6-month loss barely related to 6-12-month change, r = -0.09;
  //  some continue to lose, some plateau, some regain after month 6). Spread scale is an assumption: 1.5 + 0.22 x |result| points.
  // First half: anchors at months 3 and 6, near-linear between them, calibrated on Deanfield et al., Nature Medicine 2026 (weekly bands, 8,127 women).
  const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const gauss=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  const ex=(k,u)=>(1-Math.exp(-k*u))/(1-Math.exp(-k));
  function sampleSet(seed, perMonth){
    const r=rng(seed*7919+13);
    return END.map(L=>{
      const sd=L>=0?1.5+0.22*L:1.2;
      let y6=L>=0?0.77*L+sd*gauss(r):0.35*L+1.2*gauss(r);
      y6=Math.max(L>=0?-3:-12,Math.min(36,y6));
      // month-3 point: 60% of the month-6 point plus its own spread (0.9 x sd), matching the Nature Medicine 2026
      // weekly bands (58% of the 6-month loss by month 3; spread at 3 months = 0.70 of the spread at 6 months)
      let y3=0.60*y6+0.9*sd*gauss(r); y3=Math.max(L>=0?-3:-8,Math.min(30,y3));
      const pts=[];
      for(let i=0;i<=12*perMonth;i++){
        const m=i/perMonth;
        if(m<=3)pts.push(y3*ex(0.3,m/3));
        else if(m<=6)pts.push(y3+(y6-y3)*ex(0.3,(m-3)/3));
        else{const u=(m-6)/6;pts.push(y6+(L-y6)*(L>y6?ex(1.3,u):ex(0.3,u))) /* L = % lost: L>y6 further loss (slowing), L<y6 regain (near-linear, Murugadoss 2026) */}
      }
      pts[12*perMonth]=L; return pts;
    });
  }
  const PER_MONTH = 4;
  const makeSet = seed => sampleSet(seed, 1);
  const makeSetFine = seed => sampleSet(seed, PER_MONTH);

  // Display only (P1.1 amendment, 2026-12-17). Never consume the V0 random stream.
  const OSCILLATIONS = false;   // off since 2026-12-24 (audit): the lines carry no artificial week-to-week variation
  function displaySet(seed, oscillations = OSCILLATIONS) {
    const fine = makeSetFine(seed);
    if (!oscillations) return fine;
    const random = rng(seed ^ 0x564953);
    return fine.map(row => {
      const amplitude = 0.3 + 0.5 * random();
      return row.map((loss, i) => {
        if (i % PER_MONTH === 0) return loss;
        const ramp = Math.min(1, i / (3 * PER_MONTH));
        return loss + amplitude * ramp * (2 * random() - 1);
      });
    });
  }

  const SHOWN_SET=432;
  const MEAN_12 = AVG[12], SD_12 = 9.6;
  const SIM = { sims: makeSet(SHOWN_SET), mean: AVG };

  // The graph uses signed weight change, the V0 model uses percentage lost.
  const change = values => values.map(loss => -loss);
  const chartData = { sims: displaySet(SHOWN_SET).map(change), mean: change(SIM.mean) };

  return { chartData, N, STEP, V_MAX, V_MIN, monthOf, clamp, END, GROUPS, AVG, makeSet, makeSetFine, displaySet, OSCILLATIONS, SHOWN_SET, MEAN_12, SD_12, SIM };
})();
