export const normalizeUrl = (url: string) => {
  try {
    return new URL(url).toString();
  } catch (error) {
    console.error('Invalid URL', url);
    return '';
  }
};
