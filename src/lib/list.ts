export const toggleInList = <T,>(list: readonly T[], value: T) =>
  list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value]
