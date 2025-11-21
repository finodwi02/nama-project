import { useState } from "react";
import Display from "../components/Display";
import ButtonGrid from "../components/ButtonGrid";

function CalculatorPage() {
  const [value, setValue] = useState("0");

  const handleInput = (input) => {
    // Clear
    if (input === "AC") return setValue("0");

    // Toggle sign
    if (input === "+/-") {
      setValue((prev) => String(parseFloat(prev) * -1));
      return;
    }

    // Prevent double decimal
    if (input === "." && value.includes(".")) return;

    // Operators
    if (["+", "-", "*", "/"].includes(input)) {
      setValue((prev) => prev + " " + input + " ");
      return;
    }

    // Calculate
    if (input === "=") {
      try {
        const result = eval(value);
        setValue(String(result));
      } catch {
        setValue("Error");
      }
      return;
    }

    // Numeric input
    setValue((prev) => (prev === "0" ? input : prev + input));
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen 
                bg-gradient-to-r from-blue-200 to-purple-300"
    >
      <div className="bg-white p-6 rounded-xl shadow-xl w-80">
        <Display value={value} />
        <ButtonGrid onButtonClick={handleInput} />
      </div>
    </div>
  );
}

export default CalculatorPage;
