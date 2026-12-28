import { useEffect, useState } from "react";
import { getHealth } from "./api";

export function App() {
  const [backend, setBackend] = useState("connecting…");

  useEffect(() => {
    const controller = new AbortController();
    getHealth(controller.signal)
      .then(({ status, version }) => setBackend(`${status} (v${version})`))
      .catch(() => {
        if (!controller.signal.aborted) {
          setBackend("unreachable");
        }
      });
    return () => controller.abort();
  }, []);

  return (
    <main>
      <h1>Builder</h1>
      <p>Backend: {backend}</p>
    </main>
  );
}
