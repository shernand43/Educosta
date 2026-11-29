export const NEWS_GROUP_SIZE = 3;

export function circularNewsIndex(index: number, delta: number, total = 9) {
  return ((index + delta) % total + total) % total;
}

export function newsGroupStart(group: number) {
  return group * NEWS_GROUP_SIZE;
}