export const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const isEmail = (email) => {
  return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
}