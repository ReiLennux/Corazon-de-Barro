import {
  TextInput,
  Label,
  Textarea,
  Button,
  Card,
  ToggleSwitch,
  Alert,
  Spinner,
} from "flowbite-react";
import { ArrowLeft, Package, FileText, DollarSign, Box } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useGetProductById } from "../../../hooks/Products/useGetProductById";
import { useCreateProduct } from "../../../hooks/Products/useCreateProduct";
import {
  useCategories,
  useRegions,
} from "../../../hooks/Products/useProductFilters";
import { useUpdateProduct } from "../../../hooks/Products/useUpdateProduct";
import ImageManager from "./ImageManager";
import {
  Field,
  TextareaField,
  SelectField,
} from "../../../components/fields/Fields";

const productSchema = yup.object().shape({
  name: yup
    .string()
    .required("El nombre del producto es obligatorio")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  description: yup
    .string()
    .required("La descripción es obligatoria")
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(500, "La descripción no puede exceder 500 caracteres"),
  price: yup
    .number()
    .required("El precio es obligatorio")
    .positive("El precio debe ser mayor a 0")
    .min(0.01, "El precio mínimo es 0.01")
    .transform((value) => Math.round(value * 100) / 100)
    .typeError("Debe ser un número válido"),
  stock: yup
    .number()
    .required("El stock es obligatorio")
    .integer("El stock debe ser un número entero")
    .min(0, "El stock no puede ser negativo")
    .typeError("Debe ser un número válido"),
  categoryId: yup
    .string()
    .required("La categoría es obligatoria")
    .test(
      "not-empty",
      "Debes seleccionar una categoría",
      (value) => value !== ""
    ),
  regionId: yup
    .string()
    .required("La región es obligatoria")
    .test("not-empty", "Debes seleccionar una región", (value) => value !== ""),
  isActive: yup.boolean(),
  images: yup.array(),
});

function ProductForm({
  onSubmit,
  categoriesFilter,
  regionsFilter,
  isEditing,
  loading,
  error,
  control,
  register,
  formErrors,
  watch,
  setValue,
}) {
  const isActive = watch("isActive");

  return (
    <Card className="shadow-md">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-4">
          <Field
            id="product-name"
            label="Nombre del producto"
            icon={Package}
            placeholder="Ej. Corazón hecho de barro"
            {...register("name")}
            error={formErrors.name?.message}
            disabled={loading}
          />

          <TextareaField
            id="description"
            label="Descripción"
            placeholder="Escribe una descripción detallada del producto..."
            {...register("description")}
            error={formErrors.description?.message}
            disabled={loading}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            id="category"
            label="Categoría"
            options={categoriesFilter.map((cat) => ({
              value: cat.categoryId,
              label: cat.name,
            }))}
            {...register("categoryId")}
            error={formErrors.categoryId?.message}
            disabled={loading}
          />

          <SelectField
            id="region"
            label="Región"
            options={regionsFilter.map((reg) => ({
              value: reg.regionId,
              label: reg.name,
            }))}
            {...register("regionId")}
            error={formErrors.regionId?.message}
            disabled={loading}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            id="stock"
            label="Stock disponible"
            icon={Box}
            type="number"
            placeholder="0"
            {...register("stock")}
            error={formErrors.stock?.message}
            disabled={loading}
            min="0"
            step="1"
            onKeyPress={(e) => {
              if (
                e.key === "." ||
                e.key === "," ||
                e.key === "-" ||
                e.key === "e"
              ) {
                e.preventDefault();
              }
            }}
            onPaste={(e) => {
              const pastedText = e.clipboardData.getData("text");
              if (!/^\d+$/.test(pastedText)) {
                e.preventDefault();
              }
            }}
          />

          <Field
            id="price"
            label="Precio (MXN)"
            icon={DollarSign}
            type="number"
            placeholder="0.00"
            {...register("price")}
            error={formErrors.price?.message}
            disabled={loading}
            min="0"
            step="0.01"
            onKeyPress={(e) => {
              const target = e.target;
              const value = target.value;

              if (value.includes(".")) {
                const decimalPart = value.split(".")[1];
                if (
                  decimalPart &&
                  decimalPart.length >= 2 &&
                  target.selectionStart > value.indexOf(".")
                ) {
                  e.preventDefault();
                }
              }

              if (e.key === "." && value.includes(".")) {
                e.preventDefault();
              }

              if (e.key === "-" || e.key === "e" || e.key === "E") {
                e.preventDefault();
              }
            }}
            onInput={(e) => {
              const value = e.target.value;
              if (value.includes(".")) {
                const parts = value.split(".");
                if (parts[1] && parts[1].length > 2) {
                  e.target.value = parts[0] + "." + parts[1].substring(0, 2);
                  setValue("price", parseFloat(e.target.value));
                }
              }
            }}
            onPaste={(e) => {
              const pastedText = e.clipboardData.getData("text");
              if (!/^\d*\.?\d{0,2}$/.test(pastedText)) {
                e.preventDefault();
              }
            }}
            onBlur={(e) => {
              const value = parseFloat(e.target.value);
              if (!isNaN(value)) {
                setValue("price", parseFloat(value.toFixed(2)));
              }
            }}
          />
        </div>

        {isEditing && (
          <div className="border-t pt-4">
            <Label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
              Estado del producto
            </Label>
            <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <ToggleSwitch
                    id="isActive"
                    color="warning"
                    checked={field.value}
                    onChange={field.onChange}
                    disabled={loading}
                  />
                )}
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {isActive ? "✓ Activo" : "✗ Inactivo"}
              </span>
            </div>
          </div>
        )}

        {error && (
          <Alert color="failure" className="mt-4">
            <div className="flex items-start">
              <svg
                className="flex-shrink-0 w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="ml-3">
                <h3 className="text-sm font-medium">Error al guardar</h3>
                <p className="text-sm mt-1">{error}</p>
              </div>
            </div>
          </Alert>
        )}
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-700 hover:bg-amber-900"
          size="lg"
        >
          {loading ? (
            <>
              <Spinner size="sm" className="mr-2" color="warning" />
              Guardando...
            </>
          ) : isEditing ? (
            "Actualizar producto"
          ) : (
            "Guardar producto"
          )}
        </Button>
      </form>
    </Card>
  );
}

export default function ManageProductPage() {
  const [categoriesFilter, setCategoriesFilter] = useState([]);
  const [regionsFilter, setRegionsFilter] = useState([]);
  const {
    create,
    loading: createLoading,
    error: createError,
  } = useCreateProduct();
  const {
    update,
    loading: updateLoading,
    error: updateError,
  } = useUpdateProduct();
  const { product } = useGetProductById();
  const { categories } = useCategories();
  const { regions } = useRegions();
  const { id } = useParams();

  const isEditing = id && id !== "undefined";
  const loading = createLoading || updateLoading;
  const error = createError || updateError;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors: formErrors },
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      categoryId: "",
      regionId: "",
      isActive: false,
      stock: 0,
      images: [],
    },
  });

  const images = watch("images");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesRes = await categories();
        if (categoriesRes.isSuccess) {
          setCategoriesFilter(categoriesRes.result);
        }
      } catch (error) {
        console.error("Error al cargar categorías:", error);
      }

      try {
        const regionsRes = await regions();
        if (regionsRes?.isSuccess) {
          setRegionsFilter(regionsRes.result);
        }
      } catch (error) {
        console.error("Error al cargar regiones:", error);
      }

      if (isEditing) {
        try {
          const productRes = await product(id);
          if (productRes.isSuccess) {
            const prod = productRes.result;

            reset({
              name: prod.name,
              description: prod.description,
              price: prod.price,
              stock: prod.stock,
              isActive: prod.isActive,
              categoryId: prod.category?.categoryId?.toString() || "",
              regionId: prod.region?.regionId?.toString() || "",
              images: Array.isArray(prod.imageUrls) ? prod.imageUrls : [],
            });
          }
        } catch (error) {
          console.error("Error al obtener el producto:", error);
        }
      }
    };

    fetchData();
  }, [id]);

  const onSubmit = async (data) => {
    const productData = {
      ...data,
      categoryId: parseInt(data.categoryId),
      regionId: parseInt(data.regionId),
    };

    if (isEditing) {
      const response = await update({ productId: id, ...productData });
      if (response.isSuccess) {
        window.location.href = "/my-products";
      }
    } else {
      const response = await create(productData);
      if (response.isSuccess) {
        window.location.href = "/my-products";
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => (window.location.href = "/my-products")}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-900 transition-colors dark:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Volver</span>
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <h1 className="text-2xl font-serif sm:text-3xl text-amber-900">
            {isEditing ? "Editar publicación" : "Agregar publicación"}
          </h1>
        </div>

        <ProductForm
          onSubmit={handleSubmit(onSubmit)}
          categoriesFilter={categoriesFilter}
          regionsFilter={regionsFilter}
          isEditing={isEditing}
          loading={loading}
          error={error}
          control={control}
          register={register}
          formErrors={formErrors}
          watch={watch}
          setValue={setValue}
        />

        <ImageManager
          images={images}
          onChange={(newImages) => setValue("images", newImages)}
          disabled={loading}
          productId={id}
        />
      </div>
    </div>
  );
}
