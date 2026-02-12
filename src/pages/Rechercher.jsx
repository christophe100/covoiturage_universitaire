import { useState, useEffect } from "react";
import RechercherForm from "../components/rechercher/RechercherForm";
import TrajetCard from "../components/rechercher/TrajetCard";
import { Construction } from "lucide-react";

const Rechercher = () => {
  const [trajets, setTrajets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fonction pour récupérer les trajets de l'API
  const fetchTrajets = async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      // À adapter avec votre URL API réelle
      const queryParams = new URLSearchParams(filters);
      const response = await fetch(`YOUR_API_URL/trajets?${queryParams}`);

      if (!response.ok)
        throw new Error("Erreur lors du chargement des trajets");

      const data = await response.json();

      // Mapper les données de l'API aux props du composant TrajetCard
      const trajetsFormatted = data.map((trajet) => ({
        driverName: trajet.conducteur_nom,
        driverInitial: trajet.conducteur_nom.charAt(0).toUpperCase(),
        driverRating: trajet.conducteur_note || "4",
        departCity: trajet.ville_depart,
        destinationCity: trajet.ville_destination,
        date: trajet.date_trajet, // Format: "02/02/2026"
        time: trajet.heure_depart, // Format: "07h"
        availablePlaces: trajet.places_disponibles,
      }));

      setTrajets(trajetsFormatted);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Récupérer les trajets au chargement du composant
  useEffect(() => {
    fetchTrajets();
  }, []);

  // Fonction à appeler quand le formulaire est soumis
  const handleSearch = (filters) => {
    fetchTrajets(filters);
  };

  return (
    <div className=" flex justify-center items-center min-h-screen flex-col bg-linear-to-b from-[#51898E] to-[#172628] px-10 py-10">
      <RechercherForm onSearch={handleSearch} />
      <div className="w-1/2">
        <h2 className=" font-bold text-2xl mt-10 text-left text-white">
          Trajets Disponibles
        </h2>
      </div>
      <div className="p-10 bg-[#2121212f] backdrop-blur-lg rounded-lg shadow-lg shadow-[#000000a8] w-full max-w-4xl mt-5">
        {loading ? (
          <div className="flex items-center justify-center flex-col">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
            <p className="text-white mt-4 text-lg">Chargement des trajets...</p>
          </div>
        ) 
        // : error ? (
        //   <div className="flex items-center justify-center flex-col">
        //     <p className="text-red-500 mt-4 text-lg">Erreur: {error}</p>
        //   </div>
        // ) 
        : trajets.length < 1 ? (
          <div className="w-full">
            <div className=" mt-10 flex items-center justify-center flex-col">
              <Construction strokeWidth={1} className=" h-50 w-50 text-white" />
              <p className="text-white mt-4 text-lg">
                Aucun trajet n'est disponible pour le moment
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {trajets.map((trajet, index) => (
              <TrajetCard key={index} trajet={trajet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Rechercher;
