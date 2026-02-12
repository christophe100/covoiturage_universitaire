import { Search } from "lucide-react";
import { useNavigate } from "react-router";
import Input from "./Input";
import { useFormContext } from "../context/FormContext";

const RechercherForm = () => {
  const { state, getChangeHandler, submitForm } = useFormContext();
  const navigate = useNavigate();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submitForm(() => {
          navigate("/rechercher");
        });
      }}
      className=" flex flex-col items-center 
      justify-center w-96 md:w-1/3  bg-[rgba(0,0,0,0.28)] backdrop-blur-sm
       rounded-[20px] shadow-xl shadow-[#454545] h-96 gap-10 p-10  "
    >
      <div
        className="flex flex-col items-center 
      justify-center gap-2 w-full"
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
        className="btn btn-lg bg-[#51898E] rounded-lg w-full shadow-lg shadow-black border-none hover:scale-102 hover:bg-[#457a7f] transition-all"
      >
        {" "}
        <Search /> Rechercher{" "}
      </button>
    </form>
  );
};

export default RechercherForm;
