import { Calendar, Search } from "lucide-react";
import Input from "./Input";

const RechercherForm = () => {
  return (
    <form
      action=""
      className=" flex flex-col items-center 
      justify-center w-1/3 bg-[rgba(47,46,46,0.12)] backdrop-blur-lg
       rounded-lg shadow-xl shadow-[#454545] h-96 gap-10 p-10  "
    >
       <h2 className=" text-2xl font-semibold ">Chercher votre trajet</h2>
      <div className="flex flex-col items-center 
      justify-center gap-2 w-full">
        <Input placeholder={"Départ"} />
        <Input placeholder={"Destination"} />
        <Input placeholder={"jj/mm/aaaa"} type={"date"} />
      </div>
      <button className="btn bg-black rounded-lg w-full text-white border-none"> <Search/> {" "} Rechercher </button>
    </form>
  );
};

export default RechercherForm;
