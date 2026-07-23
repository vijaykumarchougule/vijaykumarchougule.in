import Home from "./pages/Home";
import JavaBook from "./pages/java-book/JavaBook";
import PrivacyPolicy from "./pages/PrivacyPolicy";

function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";

  if (path === "/myapps/privacy-policy") {
    return <PrivacyPolicy />;
  }

  if (path === "/java-book") {
    return <JavaBook />;
  }

  return <Home />;
}

export default App;