import { Link } from "react-router";
import background from "../assets/bglayer.png";


const style = {
    backgroundImage: `url(${background})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height:"100%",
    weight:"100%",
    
  };
const Section2 = () => {
    return <div style={style} className="text-center flex items-center justify-center py-20">
            <div className="flex flex-col items-center justify-center gap-5 rounded-2xl shadow-black shadow-2xl w-1/2  py-20 bg-base-200">
                <div>
                    <h3 className=" text-2xl font-bold">
                        Vous pouvez dès maintenant publiez un trajet
                    </h3>
                    <p className=" text-sm">Partagez vos frais et rencontrez de nouveaux étudiants</p>
                </div>
                <Link to={"/ajouter"} className=" btn btn-lg bg-black rounded-lg text-white border-none">Publier un trajer</Link>
            </div>
    </div>
}

export default Section2;