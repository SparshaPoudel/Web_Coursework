// Appointment times are local to the Kathmandu studio, regardless of server timezone.
function validateBookingTime(date, time, now = Date.now()) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)
      || typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return 'Choose a valid date and time.';
  }
  const start = new Date(`${date}T${time}:00+05:45`).getTime();
  if (!Number.isFinite(start) || new Date(start + 345 * 60000).toISOString().slice(0, 10) !== date) {
    return 'Choose a valid date.';
  }
  if (start < now + 2 * 3600000 || start > now + 60 * 86400000) {
    return 'Choose a time at least 2 hours ahead and within the next 60 days.';
  }
  if (time < '09:00' || time > '20:00' || !['00', '30'].includes(time.slice(3))) {
    return 'Choose an appointment time between 09:00 and 20:00, in 30-minute steps.';
  }
  return null;
}
module.exports = { validateBookingTime };
