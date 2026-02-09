import { Search, CirclePlus, CircleUserRound, List } from "lucide-react";
import logo from "../assets/Logo.png";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className=" flex items-center justify-between w-full py-3 px-10 shadow-2xl z-10 top-0 bg-white fixed">
      <Link to={"/"} className="flex items-center gap-2">
        <img src={logo} alt="Logo" className=" h-10" />
        <h3 className="text-xl font-bold ">SameWay</h3>
      </Link>
      <ul className=" flex items-center gap-2.5">
        <Link className=" btn btn-ghost rounded-lg hover:border-none" to={"/rechercher"}>
          {" "}
          <Search /> <span>Rechercher</span>
        </Link>
        <Link className=" btn btn-ghost rounded-lg hover:border-none" to={"/ajouter"}>
          {" "}
          <CirclePlus /> <span>Ajouter</span>
        </Link>
        <Link className=" btn btn-ghost rounded-lg hover:border-none" to={"/mestrajets"}>
          {" "}
          <List /> <span>Mes trajets</span>
        </Link>
        <Link className=" btn btn-ghost rounded-lg hover:border-none" to={"/profil"}>
          {" "}
          <CircleUserRound /> <span>Profil</span>
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
