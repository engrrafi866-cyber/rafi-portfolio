export default function LiveClock() {
  return (
    <div className="live-clock" aria-label="Current Bangladesh local time">
      <span className="live-clock-label">BANGLADESH TIME</span>
      <time className="live-clock-time" data-bangladesh-clock>Loading...</time>
      <span className="live-clock-date" data-bangladesh-date>Rajshahi · Bangladesh</span>
    </div>
  );
}
