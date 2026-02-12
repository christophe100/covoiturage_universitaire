import { Search } from "lucide-react";
import Input from "../Input";
import { useFormContext } from "../../context/FormContext";

const RechercherForm = () => {
  const { state, getChangeHandler, submitForm } = useFormContext();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submitForm(() => {
          console.log("Recherche effectuée :", state);
          // Vous pouvez ajouter ici la logique de recherche (appel API, filter, etc.)
        });
      }}
      className="w-96 md:w-1/2 md:flex-row flex-col flex items-center gap-8 justify-center p-5 bg-[#212121] rounded-lg shadow-lg"
    >
      <div
        className="flex items-center flex-col md:flex-row 
      justify-center gap-5 w-full"
      >
        <Input
          placeholder={"Départ"}
          value={state.depart}
          onchange={getChangeHandler("depart")}
        />
        <Input
          placeholder={"Destination"}
          value={state.destination}
          onchange={getChangeHandler("destination")}
        />
        <Input
          placeholder={"jj/mm/aaaa"}
          type={"date"}
          value={state.date}
          onchange={getChangeHandler("date")}
        />
      </div>
      <button
        type="submit"
        className="btn btn-md mt-2 bg-[#51898E] rounded-lg shadow-lg shadow-black border-none hover:scale-102 hover:bg-[#457a7f] transition-all"
      >
        {" "}
        <Search /> Rechercher{" "}
      </button>
    </form>
  );
};

export default RechercherForm;
