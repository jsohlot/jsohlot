import { sampleWeek, summarizeSleep } from './summary.mjs';

const gap = document.querySelector('#gap');
const average = document.querySelector('#average');
const coverage = document.querySelector('#coverage');
const evidence = document.querySelector('#evidence');

function formatSleep(minutes) {
  const rounded = Math.round(minutes);
  return `${Math.floor(rounded / 60)} h ${rounded % 60} min`;
}

function render() {
  const days = sampleWeek(gap.checked);
  const { meanMinutes, recordedNights, totalNights } = summarizeSleep(days);

  average.textContent = meanMinutes === null ? 'Unavailable' : formatSleep(meanMinutes);
  coverage.textContent = `${recordedNights} of ${totalNights} nights recorded.`;

  const rows = days.map(({ day, sleepMinutes, checkIn }) => {
    const row = document.createElement('tr');
    const dayCell = document.createElement('th');
    const sleepCell = document.createElement('td');
    const checkInCell = document.createElement('td');

    dayCell.scope = 'row';
    dayCell.textContent = day;
    sleepCell.textContent = sleepMinutes === null ? 'Missing reading' : formatSleep(sleepMinutes);
    checkInCell.textContent = checkIn ?? 'No check-in';
    checkInCell.classList.toggle('empty', checkIn === null);
    row.classList.toggle('missing', sleepMinutes === null);
    row.append(dayCell, sleepCell, checkInCell);
    return row;
  });
  evidence.replaceChildren(...rows);
}

gap.addEventListener('change', render);
render();
