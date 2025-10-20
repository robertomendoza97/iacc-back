export const normalizeText = (string: string, keepOneSpace = false) => {
  return string
    .toLowerCase()
    .split(' ')
    .filter((word) => word !== '')
    .join(keepOneSpace ? ' ' : '');
};
