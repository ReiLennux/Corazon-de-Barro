import { useState, useEffect } from "react";
import { Card, Badge, Spinner, Alert } from "flowbite-react";
import { ShoppingCart, Calendar, DollarSign, User, Mail, Phone, CreditCard, AlertCircle } from "lucide-react";
import { useMyOrders } from "../../hooks/Order/useMyOrders";

export default function OrderPage() {
  const [orders, setOrders] = useState([]);
  const { myOrders, loading, error } = useMyOrders();

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await myOrders();
        if (response.isSuccess) {
          setOrders(response.result || []);
        }
      } catch (err) {
        console.error("Error loading orders:", err);
      }
    };

    loadOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "success";
      case "PendingPayment":
        return "warning";
      case "FailedPayment":
        return "failure";
      default:
        return "gray";
    }
  };

  const formatStatus = (status) => {
    switch (status) {
      case "PendingPayment":
        return "Pendiente por pago";
      case "FailedPayment":
        return "Pago fallido"
      case "Paid":
        return "Pago Completado"
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen pt-34 pb-8 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="mb-6">
            <h1 className="text-3xl font-serif text-gray-900">Historial de ordenes de Compra</h1>
            <p className="text-gray-600 mt-1">
              {orders.length} {orders.length === 1 ? "orden" : "ordenes"} en total.
            </p>
          </div>

        {loading && (
          <div className="flex flex-col justify-center items-center py-20">
            <Spinner color="warning" size="xl" className="mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Loading your orders...</p>
          </div>
        )}

        {error && (
          <Alert color="failure" icon={AlertCircle}>
            <span className="font-medium">Error!</span> {error}
          </Alert>
        )}

        {orders.length === 0 && !loading && !error && (
          <div>
            <div className="text-center py-12">
              <ShoppingCart className="w-20 h-20 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
              <p className="text-xl text-gray-500 dark:text-gray-400">No has generado ninguna orden.</p>
              <p className="text-gray-400 dark:text-gray-500 mt-2">Tu historial de ordenes de pago aparecerán aquí.</p>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.orderHeaderId} className="overflow-hidden">
              <div className="-m-6 p-6 ">
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      Orden #{order.orderHeaderId}
                    </h2>
                    <div className="flex items-center gap-2 text-amber-800">
                      <Calendar className="w-5 h-5" />
                      <span>
                        {new Date(order.orderDate).toLocaleDateString('es-MX', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <Badge color={getStatusColor(order.orderStatus)} size="lg" className="mb-3 w-fit">
                      {formatStatus(order.orderStatus)}
                    </Badge>
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-2xl font-bold">${order.orderTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Información de Envío
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <User className="w-4 h-4" />
                    <span>{order.shippingName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Mail className="w-4 h-4" />
                    <span>{order.shippingEmail}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Phone className="w-4 h-4" />
                    <span>{order.shippingPhone}</span>
                  </div>
                </div>
                {order.paymentIntentId && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <CreditCard className="w-4 h-4" />
                    <span>Id de Pago: {order.paymentIntentId}</span>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Productos ({order.orderDetails.length})
                </h3>
                <div className="space-y-3">
                  {order.orderDetails.map((item, index) => (
                    <div
                      key={item.productId || index}
                      className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 dark:text-gray-200">
                          {item.productName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Cantidad: {item.count} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                          ${(item.count * item.price).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}