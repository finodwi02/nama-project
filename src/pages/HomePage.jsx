import StudentCard from "../components/StudentCard";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const students = [
    {
      name: "Fino Dwi Fajar",
      nim: "103032430017",
      birth: "02 agustus 2006",
      hobby: "mendengarkan lagu",
    },
    {
      name: "akbar",
      nim: "230002",
      birth: "2004-01-20",
      hobby: "Menggambar",
    },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 px-6 py-10 
                    flex flex-col items-center"
    >
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
        Daftar Kartu Mahasiswa
      </h1>

      <div className="flex flex-col items-center space-y-5 w-full">
        {students.map((s, i) => (
          <StudentCard
            key={i}
            name={s.name}
            nim={s.nim}
            birth={s.birth}
            hobby={s.hobby}
          />
        ))}
      </div>

      <button
        onClick={() => navigate("/calculator")}
        className="mt-8 bg-blue-600 hover:bg-blue-700
                text-white px-6 py-3 rounded-xl 
                  shadow-lg transition text-center"
      >
        Buka Kalkulator
      </button>
    </div>
  );
}

export default HomePage;
