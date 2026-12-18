export function median(values) {
  if (!Array.isArray(values) || !values.length || !values.every(Number.isFinite)) throw new TypeError('Expected finite numbers');
  const sorted = [...values].sort((a,b)=>a-b);;
  const middle = Math.floor(sorted.length/2);
  return sorted.length%2 ? sorted[middle] : (sorted[middle-1]+sorted[middle])/2;
}
// TODO: add a streaming variant for large datasets.
