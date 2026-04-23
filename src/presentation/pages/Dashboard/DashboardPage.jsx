import { RefreshCcw, TrendingUp, Package, Clock } from "lucide-react";
import DashboardChart from "./DashboardChart";
import DashboardTable from "./DashboardTable";
import DashboardActivity from "./DashboardActivity";
import { useKPIPendingOrders } from "../../hooks/Dashboard/useKPIPendingOrders";
import { useKPITotalOrders } from "../../hooks/Dashboard/useKPITotalOrders";
import { useKPITotalSales } from "../../hooks/Dashboard/useKPITotalSales";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [kpiTotalSales, setKpiTotalSales] = useState(0);
  const [kpiTotalOrders, setKpiTotalOrders] = useState(0);
  const [kpiPendingOrders, setKpiPendingOrders] = useState(0);

  const {
    totalSales,
    loading: isLoadingTotalSales,
    error: TotalSalesError,
  } = useKPITotalSales();

  const {
    totalOrders,
    loading: isLoadingTotalOrders,
    error: TotalOrdersError,
  } = useKPITotalOrders();

  const {
    pendingOrders,
    loading: isLoadingPendingOrders,
    error: TotalPendingError,
  } = useKPIPendingOrders();

  useEffect(() => {
    async function fetchKPIs() {
      try {
        const [
          kpiTotalSalesResponse,
          kpiTotalOrdersResponse,
          kpiPendingOrdersResponse,
        ] = await Promise.all([totalSales(), totalOrders(), pendingOrders()]);

        if (kpiTotalSalesResponse.isSuccess) {
          setKpiTotalSales(kpiTotalSalesResponse.result);
        }
        if (kpiTotalOrdersResponse.isSuccess) {
          setKpiTotalOrders(kpiTotalOrdersResponse.result);
        }
        if (kpiPendingOrdersResponse.isSuccess) {
          setKpiPendingOrders(kpiPendingOrdersResponse.result);
        }
      } catch (error) {
        console.error("Error fetching kpi:", error);
      }
    }

    fetchKPIs();
  }, []);

  return (
    <div className="min-h-screen pt-16 sm:pt-20 lg:pt-24 pb-8 px-3 sm:px-4 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-[1400px] mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-amber-900 dark:text-amber-500">
            Dashboard General
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
          <KpiCard
            title="Total Sales"
            value={`$${kpiTotalSales}`}
            icon={<TrendingUp className="text-amber-900 dark:text-amber-500" />}
            loading={isLoadingTotalSales}
            error={TotalSalesError}
          />
          <KpiCard
            title="Total Orders"
            value={kpiTotalOrders}
            icon={<Package className="text-amber-900 dark:text-amber-500" />}
            loading={isLoadingTotalOrders}
            error={TotalOrdersError}
          />
          <KpiCard
            title="Pending Orders"
            value={kpiPendingOrders}
            icon={<Clock className="text-amber-900 dark:text-amber-500" />}
            loading={isLoadingPendingOrders}
            error={TotalPendingError}
          />
        </div>

        {/* Chart Section */}
        <div className="w-full">
          <DashboardChart />
        </div>

        {/* Tables Section */}
        <div className="w-full">
          <DashboardTable />
        </div>

        {/* Activity Section */}
        <div className="w-full">
          <DashboardActivity />
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon, loading, error }) {
  return loading ? (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
      <div className="animate-pulse h-1 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
    </div>
  ) : error ? (
    <div className="p-4 bg-red-100 dark:bg-red-800 rounded-lg shadow">
      <p className="text-red-700 dark:text-red-300">
        Oh no... <br /> hubo un problema al cargar este dato
      </p>
    </div>
  ) : (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow flex items-center">
      <div className="p-3 bg-amber-100 dark:bg-amber-700 rounded-full mr-4">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-semibold text-amber-900 dark:text-amber-500">
          {value}
        </p>
      </div>
    </div>
  );
}
