// Filter over distance, independent of control point density. Reflect the
// gradient at each boundary to preserve the original endpoint elevations.
export function smoothProfile(track: { length: number }[], values: number[], radius: number) {
  const end = track.length - 1
  return track.map((point, i) => {
    if (i === 0 || i === end) return values[i]
    let sum = 0, total = 0
    const add = (y: number, x: number, ds: number) => {
      const w = ds * Math.max(0, 1 - ((x - point.length) / radius) ** 2) ** 3
      total += w
      sum += (y - values[i]) * w
    }
    const sample = (j: number) => {
      const ds = (track[Math.min(end, j + 1)].length - track[Math.max(0, j - 1)].length) / 2
      add(values[j], track[j].length, ds)
      if (point.length < radius) add(2 * values[0] - values[j], -track[j].length, ds)
      if (track[end].length - point.length < radius) add(2 * values[end] - values[j], 2 * track[end].length - track[j].length, ds)
    }
    for (let j = i; j >= 0 && point.length - track[j].length < radius; j--) sample(j)
    for (let j = i + 1; j <= end && track[j].length - point.length < radius; j++) sample(j)
    return total ? values[i] + sum / total : values[i]
  })
}
