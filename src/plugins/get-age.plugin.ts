
export const getAge = (birhdate: string) => {
  if (!birhdate) return new Error('Birthdate is required');

  return new Date().getFullYear() - new Date(birhdate).getFullYear();
}
