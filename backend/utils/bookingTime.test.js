const test = require('node:test');
const assert = require('node:assert/strict');
const { validateBookingTime } = require('./bookingTime');
const now = Date.parse('2026-10-02T08:00:00+05:45');
test('uses Kathmandu time and accepts the two-hour boundary', () => {
  assert.equal(validateBookingTime('2026-10-02', '10:00', now), null);
  assert.ok(validateBookingTime('2026-10-02', '09:30', now));
});
test('rejects invalid dates, times, hours, and dates beyond the booking window', () => {
  for (const [date, time] of [['2026-02-30', '10:00'], ['2026-10-03', '25:00'], ['2026-10-03', '08:30'], ['2026-10-03', '10:15'], ['2027-01-01', '10:00']]) {
    assert.ok(validateBookingTime(date, time, now));
  }
});
