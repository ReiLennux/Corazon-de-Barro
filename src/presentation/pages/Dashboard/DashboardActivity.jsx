import {
  TabItem,
  Tabs,
  TableBody,
  TableRow,
  TableCell,
  Table,
  Badge,
  Avatar,
} from "flowbite-react";
import {
  Clock,
  ShoppingCart,
  XCircle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRecentOrders } from "../../hooks/Dashboard/useRecentOrders";
import { useFailedPayments } from "../../hooks/Dashboard/useFailedPayments";

const formatRelativeDate = (input) => {
  let date;
  if (typeof input === "string") {
    const fixed = input.replace(/(\.\d{3})\d+/, "$1");
    date = new Date(fixed);
  } else {
    date = input;
  }

  if (isNaN(date)) return "Fecha inválida";

  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Justo ahora";
  if (minutes < 60) return `Hace ${minutes} min`;
  if (hours < 24) return `Hace ${hours}h`;
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
};

const getStatusBadge = (status) => {
  const statusConfig = {
    Paid: { txt: "Pago completado", color: "success", icon: CheckCircle },
    PendingPayment: {
      txt: "Pendiente por pago",
      color: "warning",
      icon: Clock,
    },
    Enviada: { color: "info", icon: ShoppingCart },
    FailedPayment: { txt: "Pago fallido", color: "failure", icon: XCircle },
    "Tarjeta inválida": { color: "failure", icon: AlertCircle },
    "Fondos insuficientes": { color: "failure", icon: AlertCircle },
    "Tiempo expirado": { color: "failure", icon: Clock },
  };

  const config = statusConfig[status] || { color: "gray", icon: AlertCircle };
  const Icon = config.icon;

  return (
    <Badge
      color={config.color}
      className="inline-flex items-center gap-1 font-semibold text-xs"
    >
      <div className="flex items-center justify-center gap-2">
        <Icon className="w-3 h-3" />
        <p>{config.txt || status}</p>
      </div>
    </Badge>
  );
};

export default function DashboardActivity() {
  const [recentActivity, setRecentActivity] = useState([]);
  const [failedActivity, setFailedActivity] = useState([]);

  const {
    recentOrders,
    loading: recentOrdersLoading,
    error: recentOrdersError,
  } = useRecentOrders();
  const {
    failedPayments,
    loading: failedOrdersLoading,
    error: failedOrdersError,
  } = useFailedPayments();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recentOrderResponse, failedPaymentsResponse] = await Promise.all(
          [recentOrders(), failedPayments()]
        );

        if (recentOrderResponse.isSuccess) {
          setRecentActivity(recentOrderResponse.result || []);
        }
        if (failedPaymentsResponse.isSuccess) {
          setFailedActivity(failedPaymentsResponse.result || []);
        }
      } catch (error) {
        console.error("Error fetching filters:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif text-amber-900 mb-4">
        Actividad Reciente
      </h1>
      <Tabs aria-label="Activity" variant="fullWidth">
        <TabItem active title="Órdenes Recientes" icon={ShoppingCart}>
          <div className="overflow-x-auto max-h-2/3 overflow-y-auto">
            <Table hoverable>
              <TableBody className="divide-y divide-gray-200">
                {recentOrdersLoading ? (
                  <>
                    <TableRow>
                      <TableCell colSpan={5} className="text-center">
                        <DashboardActivitySkeletonLoading />
                      </TableCell>
                    </TableRow>
                  </>
                ) : recentOrdersError ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12">
                      <ErrorActivityMessage message={recentOrdersError} />
                    </TableCell>
                  </TableRow>
                ) : recentActivity.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <ShoppingCart className="h-12 w-12 text-gray-400" />
                        <p className="text-gray-500">
                          No hay órdenes recientes
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  recentActivity.map((order) => (
                    <TableRow
                      key={order.orderHeaderId}
                      className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar
                            placeholderInitials={order.customerName
                              .substring(0, 2)
                              .toUpperCase()}
                            rounded
                            size="sm"
                            className="w-8 h-8 sm:w-10 sm:h-10"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">
                              {order.customerName}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              Orden #{order.orderHeaderId}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-xs sm:text-sm">
                            {formatRelativeDate(order.orderDate)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <p className="font-bold text-green-600 dark:text-green-400 text-sm sm:text-base">
                          ${order.orderTotal.toFixed(2)}
                        </p>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {getStatusBadge(order.orderStatus)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabItem>

        <TabItem title="Pagos Fallidos" icon={XCircle}>
          <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
            <Table hoverable>
              <TableBody className="divide-y divide-gray-200">
                {failedOrdersLoading ? (
                  <>
                    <TableRow>
                      <TableCell colSpan={5} className="text-center">
                        <DashboardActivitySkeletonLoading />
                      </TableCell>
                    </TableRow>
                  </>
                ) : failedOrdersError ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12">
                      <ErrorActivityMessage message={failedOrdersError} />
                    </TableCell>
                  </TableRow>
                ) : failedActivity.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <CheckCircle className="h-12 w-12 text-green-400" />
                        <p className="text-gray-500 font-medium">
                          ¡Excelente! No hay pagos fallidos
                        </p>
                        <p className="text-sm text-gray-400">
                          Todos los pagos se han procesado correctamente
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  failedActivity.map((order) => (
                    <TableRow
                      key={order.orderHeaderId}
                      className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar
                            placeholderInitials={order.customerName
                              .substring(0, 2)
                              .toUpperCase()}
                            rounded
                            size="sm"
                            className="w-8 h-8 sm:w-10 sm:h-10"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">
                              {order.customerName}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              Orden #{order.orderHeaderId}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-xs sm:text-sm">
                            {formatRelativeDate(order.orderDate)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <p className="font-bold text-red-600 dark:text-red-400 text-sm sm:text-base">
                          ${order.orderTotal.toFixed(2)}
                        </p>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {getStatusBadge(order.orderStatus)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabItem>
      </Tabs>
    </div>
  );
}

function DashboardActivitySkeletonLoading() {
  return (
    <div>
      {[...Array(4)].map((_, index) => (
        <div key={index} className="flex items-center gap-3 py-2  rounded-lg ">
          {/* Avatar Skeleton */}
          <div className="flex-shrink-0">
            <svg
              className="w-10 h-10 text-gray-200 dark:text-gray-700"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
            </svg>
          </div>
          {/* Content Skeleton */}
          <div className="flex-1 min-w-0">
            <div className="h-3 bg-gray-300 rounded-full dark:bg-gray-700 max-w-3/4 mb-2"></div>
            <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-600 max-w-5/8"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ErrorActivityMessage({ message }) {
  return (
    <div className="p-4 bg-red-100 text-red-700 rounded-lg">
      <p className="font-medium">Error: {message}</p>
    </div>
  );
}
