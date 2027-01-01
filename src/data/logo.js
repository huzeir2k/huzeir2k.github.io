// The HK logo, traced from Huzeir's original artwork. 592 by 358 units.
export const logoPoints = [
  [0, 0], [119, 0], [119, 129], [207, 129], [207, 0], [326, 0], [326, 82], [424, 0], [592, 0], [380, 179],
  [592, 358], [424, 358], [326, 275], [326, 358], [207, 358], [207, 230], [119, 230], [119, 358], [0, 358],
]
export const logoPath = `M${logoPoints.map((p) => p.join(' ')).join('L')}Z`

// A point deep inside the solid part, so the cut-out can grow past the screen around it.
export const logoHeart = [290, 179]
