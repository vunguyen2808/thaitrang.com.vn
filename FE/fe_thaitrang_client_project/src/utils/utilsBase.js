export const getURLFile = (image) => {
  if (!image) return '/placeholder.png';
  return `${process.env.NEXT_PUBLIC_API_URL_FILE}${image}`;
};
