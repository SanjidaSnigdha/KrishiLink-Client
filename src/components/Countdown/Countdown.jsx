import useNow from "../../hooks/useNow";

const Countdown = ({ expiresAt }) => {
  const now = useNow();
  const left = Math.max(0, Math.floor((new Date(expiresAt) - now) / 1000));
  if (left === 0) return <span className="font-bold text-error">Time over</span>;

  const pad = (n) => String(n).padStart(2, "0");
  return (
    <span className="font-bold text-warning">
      ⏳ {pad(Math.floor(left / 3600))}:{pad(Math.floor((left % 3600) / 60))}:
      {pad(left % 60)}
    </span>
  );
};

export default Countdown;
