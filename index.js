/**

 @param {Array<[number, number]>} ranges 
 @param {number} threshold 
 @returns {Array<[number, number]>}
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];
  
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  
  const result = [sorted[0]];
  
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const previous = result[result.length - 1];
    
    const gap = current[0] - previous[1];
    
    if (gap <= threshold) {

      previous[1] = Math.max(previous[1], current[1]);
    } else {
      result.push(current);
    }
  }
  
  return result;
};

module.exports = { mergeTimeRanges };