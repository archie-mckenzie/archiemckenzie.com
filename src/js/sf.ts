// This function also runs inline before first paint, so keep it self-contained.
export default function getSFEmoji(now = new Date()): string {
  // Average sunrise and sunset in San Francisco, January through December.
  const sunTimes = [
    ['07:20', '17:25'],
    ['07:05', '17:55'],
    ['06:40', '19:15'],
    ['06:10', '19:45'],
    ['05:50', '20:10'],
    ['05:45', '20:35'],
    ['06:00', '20:35'],
    ['06:20', '20:00'],
    ['06:45', '19:15'],
    ['07:10', '18:30'],
    ['06:50', '17:00'],
    ['07:15', '16:55'],
  ];

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    month: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const { month, hour, minute } = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const [sunrise, sunset] = sunTimes[Number(month) - 1];
  const time = `${hour}:${minute}`;
  return time >= sunrise && time < sunset ? '🌁' : '🌉';
}
