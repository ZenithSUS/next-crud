interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  color?: "accent" | "red" | "blue" | "green";
}

const colorMap: Record<string, string> = {
  accent: "bg-purple-600 hover:bg-purple-700",
  red: "bg-red-600 hover:bg-red-700",
  blue: "bg-blue-600 hover:bg-blue-700",
  green: "bg-green-600 hover:bg-green-700",
};

export const Button = ({
  onClick,
  children,
  color = "accent",
}: ButtonProps) => {
  const colorClass = colorMap[color] || colorMap.accent;

  return (
    <button
      onClick={onClick}
      className={`${colorClass} cursor-pointer rounded-2xl px-4 py-2 text-center transition duration-300 ease-in-out hover:scale-105`}
      type="button"
    >
      {children}
    </button>
  );
};

export default Button;
