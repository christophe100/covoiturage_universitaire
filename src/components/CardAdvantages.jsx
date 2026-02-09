

const CardAdvantages = ({ icon, title, description }) => {
  return <div className=" card bg-[#212121] text-white rounded-lg shadow-lg shadow-black p-5 md:w-70 w-1/3 flex flex-col items-center gap-6">
    <img src={icon} alt={title} className=" h-25" />
    <div className=" flex flex-col items-center justify-center gap-2">
        <h3 className=" text-left text-lg font-bold gap-2">{title}</h3>
        <p className=" text-left text-sm">{description}</p>
    </div>
  </div>;
};

export default CardAdvantages;
