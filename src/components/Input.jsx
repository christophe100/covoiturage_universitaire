const Input = ({ type, placeholder, label, value, onchange }) => {
  return (
    <div className=" flex flex-col items-center justify-center gap-2 w-full">
      <label htmlFor="">{label}</label>
      <div className="w-full">

      
      <input
        type={type || "text"}
        placeholder={placeholder}
        value={value}
        onChange={onchange}
        className=" input input-bordered w-full bg-white  rounded-lg focus:ring-2 focus:ring-black focus:border-black "
      />
      </div>
    </div>
  );
};

export default Input;
