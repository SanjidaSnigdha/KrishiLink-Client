import { useEffect, useState } from "react";
import { serverNow } from "../api/api";

// re-renders every second so timers count down
const useNow = () => {
  const [now, setNow] = useState(serverNow);
  useEffect(() => {
    const id = setInterval(() => setNow(serverNow()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
};

export default useNow;
