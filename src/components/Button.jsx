function Button({ label, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      className="bg-gray-200 hover:bg-gray-300 active:bg-gray-400 p-4 rounded-xl text-xl font-semibold shadow-md transition"
    >
      {label}
    </button>
  );
}

export default Button;
