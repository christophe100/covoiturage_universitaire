import icon1 from "../assets/icons/icon1.png";
import icon2 from "../assets/icons/icon2.png";
import icon3 from "../assets/icons/icon3.png";
import CardAdvantages from "./CardAdvantages";

const Avantages = () => {
  return (
    <div className="w-full py-20  text-center">
        <h2 className=" text-4xl font-bold mb-20">Pourquoi choisir SameWay ?</h2>
      <div className=" flex items-center justify-center gap-7.5 flex-col md:flex-row ">
        <CardAdvantages
          icon={icon1}
          title={"Économiser de l’argent au quotidien"}
          description={
            "En partageant les trajets entre étudiants, chacun dépense moins pour se déplacer, que ce soit pour aller en cours, à l’université ou rentrer chez soi."
          }
        />
        <CardAdvantages
          icon={icon2}
          title={"Voyager entre étudiants, en toute confiance"}
          description={
            "L’application met en relation uniquement des étudiants, avec des profils vérifiés et des avis, pour se déplacer sereinement et faire de nouvelles rencontres."
          }
        />
        <CardAdvantages
          icon={icon3}
          title={"Se déplacer plus facilement et plus vite"}
          description={
            "Fini les longues attentes ou les transports compliqués : en quelques clics, tu trouves un trajet adapté à ton emploi du temps."
          }
        />
      </div>
    </div>
  );
};

export default Avantages;
