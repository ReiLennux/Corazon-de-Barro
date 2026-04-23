import { useState } from "react";
import { Button, Card, Alert } from "flowbite-react";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useLoginUser } from "../../hooks/Auth/useLoginUser";
import { Field, PasswordField } from "../../components/fields/Fields";

const schema = yup.object().shape({
  userName: yup
    .string()
    .email("Debe ser un correo electrónico válido")
    .required("El correo es obligatorio"),
  password: yup
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
});

export default function LoginForm() {
  const { login, loading, error } = useLoginUser();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    const response = await login(data);
    if (response.isSuccess) {
      window.location.href = "/home";
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-md shadow-xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 dark:text-white mb-6">
          Iniciar Sesión
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          <Field
            id="login-email"
            label="Correo Electrónico"
            icon={Mail}
            placeholder="ejemplo@correo.com"
            {...register("userName")}
            error={errors.userName?.message}
            type="email"
          />

          <PasswordField
            id="login-password"
            label="Contraseña"
            {...register("password")}
            show={showPassword}
            toggle={() => setShowPassword(!showPassword)}
            error={errors.password?.message}
          />

          {error && (
            <Alert color="failure" className="mt-2">
              <p>{error}</p>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="mt-4 font-semibold bg-[#8E44AD] hover:bg-[#732d91] focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800"
          >
            {loading ? "Cargando..." : "Iniciar Sesión"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
