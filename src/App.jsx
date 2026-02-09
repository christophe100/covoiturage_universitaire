import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Rechercher from "./pages/Rechercher";
import Ajouter from "./pages/Ajouter";
import Profil from "./pages/Profil";
import MesTrajets from "./pages/MesTrajets";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/rechercher" element={<Rechercher />} />
        <Route path="/ajouter" element={<Ajouter />} />
        <Route path="/mestrajets" element={<MesTrajets />} />
        <Route path="/profil" element={<Profil />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
