import { CloseIcon } from "flowbite-react";
import { useState } from "react";

export default function Chip({
  text,
  color = "gray",
  className = "",
  onClose = null,
}) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    if (onClose) onClose();
  };
  return (
    <span
      id="badge-dismiss-default"
      className={`inline-flex items-center w-fit px-2 py-1 me-2 text-sm font-medium text-${color}-800 bg-${color}-100 rounded-sm dark:bg-${color}-900 dark:text-${color}-300 ${className}`}
    >
      {text}
      <button
        type="button"
        className={`inline-flex items-center p-1 ms-2 text-sm text-${color}-400 bg-transparent rounded-xs hover:bg-${color}-200 hover:text-${color}-900 dark:hover:bg-${color}-800 dark:hover:text-${color}-300`}
        onClick={handleClose}
      >
        <CloseIcon className="w-3 h-3" />
        <span className="sr-only">Remove badge</span>
      </button>
    </span>
  );
}
