import { useState, useEffect, useRef } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useCreateOrder } from "../../../hooks/Order/useCreateOrder";
import { CreditCard, Lock, AlertCircle } from "lucide-react";
import { Button, Card, Spinner, Alert } from "flowbite-react";

const stripePromise = loadStripe(import.meta.env.VITE_PUBLISHABLE_KEY);

function CheckoutForm({ orderId }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoadingPayment(true);
    setError("");

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/my-orders/success?orderId=${orderId}`,
      },
    });

    if (error) {
      console.error(error.message);
      setError(error.message);
    } else if (paymentIntent) {
      console.log("Pago confirmado:", paymentIntent);
    }

    setLoadingPayment(false);
  };

  if (!stripe || !elements) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Spinner color="warning" size="xl" />
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Cargando el módulo de pago seguro...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-14">
      <Card className="p-6 md:p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full mb-4">
            <CreditCard className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 dark:text-white">Finalizar Compra</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Completa tu información de pago de forma segura
          </p>
        </div>

        <Alert color="success" icon={Lock} className="mb-6">
          Pago 100% seguro y encriptado
        </Alert>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="bg-gray-50 dark:bg-gray-900/50">
            <PaymentElement
              options={{
                layout: "tabs",
                defaultValues: {
                  billingDetails: {
                    address: { country: "MX" },
                  },
                },
              }}
            />
          </Card>

          {error && (
            <Alert color="failure" icon={AlertCircle}>
              {error}
            </Alert>
          )}

          <Button
            type="submit"
            color="yellow"
            disabled={!stripe || loadingPayment}
            className="w-full flex items-center justify-center gap-2"
          >
            {loadingPayment ? (
              <>
                <Spinner color="warning" size="sm" />
                Procesando pago...
              </>
            ) : (
              <>
                <Lock className="w-5 h-5" />
                Pagar ahora
              </>
            )}
          </Button>

          <div className="flex items-center justify-center gap-4 pt-4 text-xs text-gray-500 dark:text-gray-400">
            <span>Powered by Stripe</span>
            <span>•</span>
            <span>SSL Encrypted</span>
            <span>•</span>
            <span>PCI Compliant</span>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default function CheckoutPage() {
  const { create, loading: creatingOrder } = useCreateOrder();
  const [clientSecret, setClientSecret] = useState("");
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");
  const didCreateOrder = useRef(false);

  useEffect(() => {
    if (didCreateOrder.current) return;
    didCreateOrder.current = true;

    const createOrder = async () => {
      try {
        const response = await create();
        if (response?.isSuccess) {
          setClientSecret(response.result.clientSecret);
          setOrderId(response.result.orderId || response.result.id);
        } else {
          setError(response?.message || "Error creando el pedido");
        }
      } catch (err) {
        console.error(err);
        setError("Error al procesar tu pedido. Por favor intenta de nuevo.");
      }
    };

    createOrder();
  }, []);

  if (!clientSecret && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="text-center max-w-md w-full p-8">
          <Spinner color="warning" size="xl" className="mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2 dark:text-white">
            {creatingOrder ? "Creando tu orden..." : "Preparando el pago..."}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Por favor espera un momento
          </p>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Alert color="failure" icon={AlertCircle} className="max-w-md w-full text-center">
          <span className="font-bold text-lg ">Error al crear la orden</span>
          <p className="mt-1">
            Lamentamos los inconvenientes. Por favor, inténtalo nuevamente. Si el problema persiste, vuelve a intentarlo más tarde.
          </p>
          <div className="mt-4">
            <Button onClick={() => window.location.reload()} color="warning" className="w-full">
              Intentar de nuevo
            </Button>
          </div>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <CheckoutForm orderId={orderId} />
      </Elements>
    </div>
  );
}
