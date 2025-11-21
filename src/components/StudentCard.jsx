import { useState } from "react";

function StudentCard({ name, nim, birth, hobby }) {
  const [showHobby, setShowHobby] = useState(false);

  return (
    <div
      className="bg-white shadow-lg border border-gray-200 p-5 rounded-xl 
                w-full max-w-md transition hover:shadow-xl hover:-translate-y-1"
    >
      <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
      <p className="text-gray-600 mt-1">NIM: {nim}</p>
      <p className="text-gray-600">Tanggal Lahir: {birth}</p>

      <button
        onClick={() => setShowHobby(!showHobby)}
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition shadow-md"
      >
        Tampilkan Hobi
      </button>

      {showHobby && (
        <p className="mt-3 text-gray-700 bg-gray-100 p-3 rounded-lg">
          Hobi: {hobby}
        </p>
      )}
    </div>
  );
}

export default StudentCard;
