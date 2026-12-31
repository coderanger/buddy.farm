// Silver cost of a single tower level, in millions.
export const levelCost = (level: number) => level * (level > 100 ? (level > 200 ? (level > 300 ? 500 : 300) : 100) : 50)