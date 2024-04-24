export const isBase64Image = (base64: string): boolean => {
  const imagePattern = /^data:image\/[a-zA-Z]+;base64,[A-Za-z0-9+/=]+$/;
  return imagePattern.test(base64);
};
