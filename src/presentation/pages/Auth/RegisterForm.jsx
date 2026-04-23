import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button, Card, Alert, Spinner, Progress } from "flowbite-react";
import {
  Mail,
  User2,
  PhoneIcon,
  MapPin,
  Building2,
  Hash,
  Globe,
} from "lucide-react";
import { useRegisterUser } from "../../hooks/Auth/useRegisterUser";
import { Field, PasswordField } from "../../components/fields/Fields";

const userInfoSchema = yup.object().shape({
  name: yup.string().required("El nombre es obligatorio"),
  email: yup
    .string()
    .email("Correo inválido")
    .required("El correo es obligatorio"),
  phoneNumber: yup
    .string()
    .matches(/^\+?[0-9\s]*$/, "Solo números y espacios")
    .max(13, "Máximo 13 caracteres")
    .required("El teléfono es obligatorio"),
  password: yup
    .string()
    .min(6, "Debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Las contraseñas no coinciden")
    .required("Confirma tu contraseña"),
});

const addressSchema = yup.object().shape({
  street: yup.string().required("La dirección es obligatoria"),
  city: yup.string().required("La ciudad es obligatoria"),
  country: yup.string().required("El país es obligatorio"),
  postalCode: yup
    .string()
    .matches(/^[0-9]{5}$/, "Debe tener 5 dígitos")
    .required("El código postal es obligatorio"),
});

export default function RegisterForm() {
  const { register: registerUser, loading, error } = useRegisterUser();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  const handleNextStep = (data) => {
    setFormData({ ...formData, ...data });
    setCurrentStep(2);
  };

  const handleSubmitFinal = async (data) => {
    const finalData = { ...formData, ...data };
    const { confirmPassword, ...dataToSend } = finalData;
    const response = await registerUser(dataToSend);
    if (response.isSuccess) window.location.href = "/auth";
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-8">
      <div className="w-full max-w-md transition-all duration-300">
        <Progress
          progress={currentStep === 1 ? 50 : 100}
          color="purple"
          size="sm"
          className="mb-6"
        />

        {currentStep === 1 ? (
          <UserInfoForm
            nextStep={handleNextStep}
            defaultValues={formData}
            error={error}
          />
        ) : (
          <AddressInfoForm
            onSubmit={handleSubmitFinal}
            onBack={() => setCurrentStep(1)}
            defaultValues={formData}
            loading={loading}
            error={error}
          />
        )}
      </div>
    </div>
  );
}

function UserInfoForm({ nextStep, defaultValues, error }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userInfoSchema),
    defaultValues,
  });

  return (
    <Card className="w-full shadow-xl border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
        Crear una Cuenta
      </h2>

      <form
        onSubmit={handleSubmit(nextStep)}
        className="flex flex-col gap-4 transition-all duration-300"
      >
        <Field
          id="name"
          label="Nombre completo"
          icon={User2}
          placeholder="Lenny Reyes"
          {...register("name")}
          error={errors.name?.message}
        />

        <Field
          id="email"
          label="Correo Electrónico"
          icon={Mail}
          type="email"
          placeholder="ejemplo@correo.com"
          {...register("email")}
          error={errors.email?.message}
        />

        <Field
          id="phoneNumber"
          label="Teléfono Celular"
          icon={PhoneIcon}
          placeholder="+521234567890"
          maxLength={14}
          {...register("phoneNumber")}
          error={errors.phoneNumber?.message}
          onInput={(e) => {
            const input = e.target;

            let value = input.value.replace(/[^0-9+]/g, "");

            if (value.includes("+")) {
              value = "+" + value.replace(/\+/g, "").replace(/[^0-9]/g, "");
            }

            if (value.length > 1 && value[0] !== "+") {
              value = value.replace(/\+/g, "");
            }

            input.value = value;
          }}
        />

        <PasswordField
          id="password"
          label="Contraseña"
          {...register("password")}
          error={errors.password?.message}
        />

        <PasswordField
          id="confirmPassword"
          label="Confirmar Contraseña"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        {(error || errors.root) && (
          <Alert color="failure">
            <p>{error || errors.root?.message}</p>
          </Alert>
        )}

        <Button
          type="submit"
          className="mt-2 font-semibold bg-[#8E44AD] hover:bg-[#732d91]"
        >
          Siguiente
        </Button>
      </form>
    </Card>
  );
}

function AddressInfoForm({ onSubmit, onBack, defaultValues, loading, error }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addressSchema),
    defaultValues,
  });

  return (
    <Card className="w-full shadow-xl border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
        Información de Dirección
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 transition-all duration-300"
      >
        <Field
          id="street"
          label="Dirección"
          icon={MapPin}
          placeholder="Calle Bonita #12 Col. Centro"
          {...register("street")}
          error={errors.street?.message}
        />

        <Field
          id="city"
          label="Ciudad"
          icon={Building2}
          placeholder="Ciudad de México"
          {...register("city")}
          error={errors.city?.message}
        />

        <Field
          id="country"
          label="País"
          icon={Globe}
          placeholder="México"
          {...register("country")}
          error={errors.country?.message}
        />

        <Field
          id="postalCode"
          label="Código Postal"
          icon={Hash}
          placeholder="12345"
          {...register("postalCode")}
          error={errors.postalCode?.message}
        />

        {error && (
          <Alert color="failure">
            <p>{error}</p>
          </Alert>
        )}

        <div className="flex gap-3 mt-3">
          <Button
            type="button"
            onClick={onBack}
            color="gray"
            className="flex-1"
          >
            Atrás
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="flex-1 font-semibold bg-[#8E44AD] hover:bg-[#732d91]"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <Spinner color="warning" size="sm" light />
                <span>Registrando...</span>
              </div>
            ) : (
              "Registrarse"
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
