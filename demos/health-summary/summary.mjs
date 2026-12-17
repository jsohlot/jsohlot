const week = [
  { day: 'Mon', sleepMinutes: 452, checkIn: null },
  { day: 'Tue', sleepMinutes: 417, checkIn: 'Early start' },
  { day: 'Wed', sleepMinutes: 483, checkIn: null },
  { day: 'Thu', sleepMinutes: 390, checkIn: 'Woke up twice' },
  { day: 'Fri', sleepMinutes: 454, checkIn: null },
  { day: 'Sat', sleepMinutes: 503, checkIn: 'Went to bed late' },
  { day: 'Sun', sleepMinutes: 468, checkIn: null },
];

export function sampleWeek(simulateGap = false) {
  return week.map((day) => ({
    ...day,
    sleepMinutes: simulateGap && day.day === 'Thu' ? null : day.sleepMinutes,
  }));
}

export function summarizeSleep(days) {
  const observed = days
    .map(({ sleepMinutes }) => sleepMinutes)
    .filter((minutes) => minutes !== null);
  const totalMinutes = observed.reduce((total, minutes) => total + minutes, 0);

  return {
    recordedNights: observed.length,
    totalNights: days.length,
    meanMinutes: observed.length === 0 ? null : totalMinutes / observed.length,
  };
}
