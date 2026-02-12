const TrajetCard = ({ trajet }) => {
  const {
    driverName,
    driverInitial,
    driverRating,
    departCity,
    destinationCity,
    date,
    time,
    availablePlaces,
  } = trajet;

  return (
    <div className="flex items-center justify-between bg-gray-100 rounded-lg p-6 shadow-sm w-full max-w-4xl">
      {/* Section conducteur */}
      <div className="flex items-center gap-4">
        {/* Avatar circulaire */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-teal-500 flex items-center justify-center text-white text-2xl font-bold">
            {driverInitial}
          </div>
        </div>

        {/* Informations conducteur */}
        <div>
          <h3 className="text-xl font-bold text-gray-900">{driverName}</h3>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="text-gray-700">{driverRating}</span>
          </div>
        </div>
      </div>

      {/* Section trajet */}
      <div className="flex-1 mx-8">
        <ul className="space-y-2 text-gray-800">
          <li>
            <span className="font-semibold">Départ:</span>{" "}
            <span className="font-bold">{departCity}</span>
          </li>
          <li>
            <span className="font-semibold">Destination:</span>{" "}
            <span className="font-bold">{destinationCity}</span>
          </li>
        </ul>
      </div>

      {/* Section date et places */}
      <div className="flex flex-col items-end gap-2 mx-4">
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">
            {date} - {time}
          </p>
          <p className="text-gray-600">
            Places: <span className="font-bold">{availablePlaces}</span>
          </p>
        </div>
      </div>

      {/* Bouton réserver */}
      <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
        Réserver
      </button>
    </div>
  );
};

export default TrajetCard;
