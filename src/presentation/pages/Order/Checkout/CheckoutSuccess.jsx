import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useOrderState } from '../../../hooks/Order/useOrderState';
import { CheckCircle, AlertCircle, Package, ArrowRight } from "lucide-react";
import { Button, Card, Spinner, Alert, Badge } from "flowbite-react";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { orderState, loading, error } = useOrderState();
  const [orderData, setOrderData] = useState(null);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const orderId = params.get("orderId");
    if (!orderId) {
      setFetchError("No se encontró el ID de la orden");
      return;
    }

    const fetchOrderState = async () => {
      try {
        const orderStateData = await orderState(orderId);
        if (orderStateData?.isSuccess) {
          setOrderData(orderStateData.result);
        } else {
          setFetchError(orderStateData?.message || "Error al obtener el estado de la orden");
        }
      } catch (err) {
        console.error("Error fetching order state:", err);
        setFetchError("Error al obtener el estado de la orden");
      }
    };
    
    fetchOrderState();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4">
        <Card className="max-w-md w-full text-center">
          <Spinner color="warning" size="xl" className="mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Verificando tu orden...</h2>
          <p>Por favor espera un momento</p>
        </Card>
      </div>
    );
  }

  if (error || fetchError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4">
        <Alert color="failure" icon={AlertCircle} className="max-w-md w-full text-center">
          <span className="font-bold text-lg">Error al verificar la orden</span>
          <p className="mt-1">{error || fetchError}</p>
          <div className="mt-4 space-y-2">
            <Button onClick={() => navigate('/my-orders')} color="yellow" className="w-full">
              Ver mis pedidos
            </Button>
          </div>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4">
      <Card className="max-w-md w-full text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
        </div>

        <h1 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-4">
          Pedido procesado
        </h1>

        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Tu pedido ha sido procesado exitosamente.
        </p>

        {orderData && (
          <Card className="bg-gray-50 dark:bg-gray-900/50 text-left mb-6">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
              Detalles de la orden
            </h3>
            {orderData.orderHeaderId && (
              <p className="mb-2">
                <span className="font-semibold">Número de orden:</span> #{orderData.orderHeaderId}
              </p>
            )}
            {orderData.orderTotal && (
              <p className="mb-2">
                <span className="font-semibold">Total pagado:</span> ${orderData.orderTotal.toFixed(2)} MXN
              </p>
            )}
            {orderData.orderStatus && (
              <Badge color="success" icon={CheckCircle} className="w-fit" >
                {orderData.orderStatus}
              </Badge>
            )}
          </Card>
        )}

        <Alert color="info" icon={Package} className="mb-6">
          Puedes revisar el estado de tu pedido en cualquier momento desde la sección de "Mis Pagos".
        </Alert>

        <div className="space-y-3">
          <Button onClick={() => navigate('/my-orders')} color="yellow" className="w-full">
            <Package className="w-5 h-5 mr-2" />
            Ver mis pedidos
          </Button>
          
          <Button
            onClick={() => navigate('/')}
            color="light"
            className="w-full flex items-center justify-center gap-2"
          >
            Seguir comprando
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
