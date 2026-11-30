export function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

export function formatNumber(n) {
  return n.toLocaleString()
}
