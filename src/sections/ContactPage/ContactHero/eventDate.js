// Bookings need notice: today and the next 3 days can't be picked
const NOTICE_DAYS = 4;

export const getMinEventDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + NOTICE_DAYS);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
