const CardAdvantages = ({ icon, title, className = "" }) => {
  return (
    <div
      className={`card bg-[#0000003b] backdrop-blur-sm rounded-2xl shadow-2xl shadow-black p-6 md:w-64 w-80 flex flex-col items-center gap-4 text-white ${className}`}
    >
      <div className=" bg-white/10 p-4 rounded-full ">{icon}</div>

      <h3 className=" text-center text-lg font-semibold">{title}</h3>
    </div>
  );
};

export default CardAdvantages;
