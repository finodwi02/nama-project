import Button from "./Button";

function ButtonGrid({ onButtonClick }) {
  const buttons = [
    "AC",
    "+/-",
    ".",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    "=",
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {buttons.map((b, i) => (
        <Button key={i} label={b} onClick={onButtonClick} />
      ))}
    </div>
  );
}

export default ButtonGrid;
