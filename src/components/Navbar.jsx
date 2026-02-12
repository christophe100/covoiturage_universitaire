import { Search, CirclePlus, CircleUserRound, List, Menu } from "lucide-react";
import logo from "../assets/images/Logo.png";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className=" flex items-center justify-between w-full py-3 px-10 shadow-2xl z-10 top-0 bg-white fixed">
      <Link to={"/"} className="flex items-center gap-2">
        <img src={logo} alt="Logo" className=" h-10" />
        <h3 className="text-xl font-bold ">SameWay</h3>
      </Link>
      <ul className={"hidden  md:flex items-center gap-2.5"}>
        <NavLink className={({isActive})=>`${isActive && `bg-base-300`} btn btn-ghost rounded-lg hover:border-none`} to={"/rechercher"}>
          {" "}
          <Search /> <span>Rechercher</span>
        </NavLink>
        <NavLink className={({isActive})=>`${isActive && `bg-base-300`} btn btn-ghost rounded-lg hover:border-none`} to={"/ajouter"}>
          {" "}
          <CirclePlus /> <span>Ajouter</span>
        </NavLink>
        <NavLink className={({isActive})=>`${isActive && `bg-base-300`} btn btn-ghost rounded-lg hover:border-none`} to={"/mestrajets"}>
          {" "}
          <List /> <span>Mes trajets</span>
        </NavLink>
        <NavLink className={({isActive})=>`${isActive && `bg-base-300`} btn btn-ghost rounded-lg hover:border-none`} to={"/profil"}>
          {" "}
          <CircleUserRound /> <span>Profil</span>
        </NavLink>
      </ul>
      <div className="md:hidden">
        <Menu/>
      </div>
    </nav>
  );
};

export default Navbar;
