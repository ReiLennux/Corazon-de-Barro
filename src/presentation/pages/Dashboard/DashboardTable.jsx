import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Avatar,
  Badge,
  Select,
  Label,
} from "flowbite-react";
import { useState, useEffect } from "react";
import { useTopCustomers } from "../../hooks/Dashboard/useTopCustomers";
import { useBestSellers } from "../../hooks/Dashboard/useBestSellers";

export default function DashboardTable() {
  const [bestSellersCount, setBestSellersCount] = useState(10);
  const [customersCount, setCustomersCount] = useState(10);

  const {
    bestSellers,
    loading: bestSellersLoading,
    error: bestSellersError,
  } = useBestSellers();
  const {
    topCustomers,
    loading: topCustomersLoading,
    error: topCustomersError,
  } = useTopCustomers();

  const [bestSellersData, setBestSellersData] = useState([]);
  const [topCustomersData, setTopCustomersData] = useState([]);

  const handleBestSellersCountChange = (value) => {
    setBestSellersCount(Number(value));
  };

  const handleCustomersCountChange = (value) => {
    setCustomersCount(Number(value));
  };

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const response = await bestSellers(bestSellersCount);

        if (response.isSuccess) {
          setBestSellersData(response.result || []);
        }
      } catch (error) {
        console.error("Error fetching best sellers:", error);
      }
    };

    fetchBestSellers();
  }, [bestSellersCount]);

  useEffect(() => {
    const fetchTopCustomers = async () => {
      try {
        const response = await topCustomers(customersCount);

        if (response.isSuccess) {
          setTopCustomersData(response.result || []);
        }
      } catch (error) {
        console.error("Error fetching top customers:", error);
      }
    };

    fetchTopCustomers();
  }, [customersCount]);

  return (
    <>
      <h1 className="text-sm font-serif sm:text-3xl text-amber-900">
        Clasificaciones
      </h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 p-4">
        {/* Best Sellers */}
        <div className="flex flex-col h-fit">
          <Card className="h-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <h1 className="text-lg sm:text-xl font-semibold">
                Tus productos mejor vendidos
              </h1>
              <div className="flex items-center gap-2">
                <Label
                  htmlFor="bestSellersCount"
                  className="whitespace-nowrap text-xs sm:text-sm"
                >
                  Mostrar últimos:
                </Label>
                <Select
                  id="bestSellersCount"
                  value={bestSellersCount}
                  onChange={(e) =>
                    handleBestSellersCountChange(e.target.value)
                  }
                  sizing="sm"
                  className="w-20"
                >
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="100">100</option>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
              <Table>
                <TableHead className="sticky top-0 bg-gray-50 dark:bg-gray-700 z-10">
                  <TableRow>
                    <TableHeadCell className="whitespace-nowrap">
                      Producto
                    </TableHeadCell>
                    <TableHeadCell className="whitespace-nowrap">
                      Unidades
                    </TableHeadCell>
                    <TableHeadCell className="whitespace-nowrap">
                      Ingresos
                    </TableHeadCell>
                  </TableRow>
                </TableHead>
                <TableBody className="divide-y divide-gray-200">
                  {bestSellersLoading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12">
                        <p className="text-gray-500">Cargando productos...</p>
                      </TableCell>
                    </TableRow>
                  ) : bestSellersError ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12">
                        <p className="text-red-500 font-medium">
                          Error al cargar productos
                        </p>
                      </TableCell>
                    </TableRow>
                  ) : bestSellersData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12">
                        <p className="text-gray-500">
                          No se encontraron productos
                        </p>
                      </TableCell>
                    </TableRow>
                  ) : (
                    bestSellersData.map((product, index) => (
                      <TableRow
                        key={`${product.productName}-${index}`}
                        className="bg-white dark:border-gray-700 dark:bg-gray-800"
                      >
                        <TableCell className="font-medium text-gray-900 dark:text-white">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <Avatar
                              img={product.productImageUrl}
                              size="md"
                              className="rounded flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-xs sm:text-sm truncate">
                                {product.productName}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            color="success"
                            className="inline-block font-bold text-xs"
                          >
                            {product.totalUnitsSold}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold text-green-600 text-xs sm:text-sm whitespace-nowrap">
                          $ {product.totalRevenue}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>

        {/* Top Customers */}
        <div className="flex flex-col h-fit">
          <Card className="h-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <h1 className="text-lg sm:text-xl font-semibold">
                Personas que aman lo que ofreces
              </h1>
              <div className="flex items-center gap-2">
                <Label
                  htmlFor="customersCount"
                  className="whitespace-nowrap text-xs sm:text-sm"
                >
                  Mostrar últimos:
                </Label>
                <Select
                  id="customersCount"
                  value={customersCount}
                  onChange={(e) => handleCustomersCountChange(e.target.value)}
                  sizing="sm"
                  className="w-20"
                >
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="100">100</option>
                </Select>
              </div>
            </div>

            <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
              <Table>
                <TableHead className="sticky top-0 bg-gray-50 dark:bg-gray-700 z-10">
                  <TableRow>
                    <TableHeadCell className="whitespace-nowrap">
                      Usuario
                    </TableHeadCell>
                    <TableHeadCell className="whitespace-nowrap">
                      Correo
                    </TableHeadCell>
                    <TableHeadCell className="whitespace-nowrap">
                      Órdenes
                    </TableHeadCell>
                    <TableHeadCell className="whitespace-nowrap">
                      Gasto
                    </TableHeadCell>
                  </TableRow>
                </TableHead>
                <TableBody className="divide-y divide-gray-200">
                  {topCustomersLoading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12">
                        <p className="text-gray-500">Cargando clientes...</p>
                      </TableCell>
                    </TableRow>
                  ) : topCustomersError ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12">
                        <p className="text-red-500 font-medium">
                          Error al cargar clientes
                        </p>
                      </TableCell>
                    </TableRow>
                  ) : topCustomersData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-12">
                        <p className="text-gray-500">
                          No se encontraron clientes
                        </p>
                      </TableCell>
                    </TableRow>
                  ) : (
                    topCustomersData.map((customer, index) => (
                      <TableRow
                        key={`${customer.username}-${index}`}
                        className="bg-white dark:border-gray-700 dark:bg-gray-800"
                      >
                        <TableCell className="font-medium text-gray-900 dark:text-white">
                          <div className="flex items-center gap-2">
                            <Avatar
                              placeholderInitials={customer.customerName
                                .substring(0, 2)
                                .toUpperCase()}
                              size="sm"
                              rounded
                              className="w-7 h-7 sm:w-8 sm:h-8"
                            />
                            <span className="font-semibold text-xs sm:text-sm truncate">
                              {customer.customerName}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm truncate max-w-[150px]">
                          {customer.customerEmail}
                        </TableCell>
                        <TableCell>
                          <Badge
                            color="info"
                            className="inline-block font-bold text-xs"
                          >
                            {customer.totalOrders}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold text-blue-600 text-xs sm:text-sm whitespace-nowrap">
                          $ {customer.totalSpent}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}