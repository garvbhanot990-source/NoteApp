import { MousePointerClick } from "lucide-react";

function Button({ children, label, onClick, type = "button" }) {
  return (
    <button onClick={onClick} type={type}>
      <MousePointerClick size={16} aria-hidden="true" />
      {children ?? label}
    </button>
  );
}

export default Button;