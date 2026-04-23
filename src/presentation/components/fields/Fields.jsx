import { useState } from "react";
import { TextInput, Label, Textarea } from "flowbite-react";
import { Lock, Eye, EyeOff } from "lucide-react";

export function Field({ id, label, icon, placeholder, error, type = "text", required = true, ...props }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
        {label} {required && <span className="text-red-600">*</span>}
      </Label>
      <TextInput
        id={id}
        type={type}
        icon={icon}
        placeholder={placeholder}
        color={error ? "failure" : "gray"}
        {...props}
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export function PasswordField({ id, label, error, required = true, ...props }) {
  const [show, setShow] = useState(false);
  
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
        {label} {required && <span className="text-red-600">*</span>}
      </Label>
      <div className="relative">
        <TextInput
          id={id}
          type={show ? "text" : "password"}
          icon={Lock}
          placeholder="••••••••"
          color={error ? "failure" : "gray"}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors"
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export function TextareaField({ id, label, placeholder, error, required = true, rows = 4, ...props }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
        {label} {required && <span className="text-red-600">*</span>}
      </Label>
      <Textarea
        id={id}
        placeholder={placeholder}
        rows={rows}
        color={error ? "failure" : "gray"}
        {...props}
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export function SelectField({ id, label, options, error, required = true, disabled = false, ...props }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
        {label} {required && <span className="text-red-600">*</span>}
      </Label>
      <select
        id={id}
        disabled={disabled}
        className={`bg-gray-50 border ${
          error ? 'border-red-500' : 'border-gray-300'
        } text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed`}
        {...props}
      >
        <option value="">Selecciona una opción</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}