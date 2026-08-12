import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RepositoryDetailPage from "./pages/RepositoryDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/repository/:owner/:repo"
        element={<RepositoryDetailPage />}
      />
    </Routes>
  );
}

export default App;
