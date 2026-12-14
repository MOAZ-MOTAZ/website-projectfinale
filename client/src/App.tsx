import { useEffect, useState } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Teaser from "./pages/Teaser";
import { getAppPath } from "./lib/navigation";

function Router() {
  const [path, setPath] = useState(() => getAppPath());

  useEffect(() => {
    const handleLocationChange = () => setPath(getAppPath());
    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  if (path === "/" || path === "/lock") return <Teaser />;
  if (path === "/home") return <Home />;
  return <NotFound />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router />
    </ErrorBoundary>
  );
}
