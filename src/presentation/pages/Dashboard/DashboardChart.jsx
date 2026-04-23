import { useEffect, useState } from "react";
import { Select, Label, Datepicker } from "flowbite-react";
import { Calendar, Clock } from "lucide-react";
import { LineChart } from "@mui/x-charts/LineChart";
import { useSalesOverTime } from "../../hooks/Dashboard/useSalesOverTime";

export default function DashboardChart() {
  const [timeOption, setTimeOption] = useState("lastWeek");
  const [customStartDate, setCustomStartDate] = useState(null);
  const [customEndDate, setCustomEndDate] = useState(null);
  const [chartData, setChartData] = useState({
    dates: [],
    sales: [],
    orders: [],
  });

  const { salesOverTime, loading, error } = useSalesOverTime();

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const getDateRange = () => {
    const today = new Date();
    let startDate, endDate;

    switch (timeOption) {
      case "lastWeek":
        startDate = new Date();
        startDate.setDate(startDate.getDate() - 7);
        endDate = today;
        break;

      case "currentMonth":
        startDate = new Date(today.getFullYear(), today.getMonth(), 1);
        endDate = today;
        break;

      case "lastMonth":
        startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        endDate = new Date(today.getFullYear(), today.getMonth(), 0);
        break;

      case "lastYear":
        startDate = new Date(today.getFullYear() - 1, 0, 1);
        endDate = new Date(today.getFullYear() - 1, 11, 31);
        break;

      case "custom":
        if (customStartDate && customEndDate) {
          startDate = new Date(customStartDate);
          endDate = new Date(customEndDate);
        } else {
          return null;
        }
        break;

      default:
        startDate = new Date();
        startDate.setDate(startDate.getDate() - 7);
        endDate = today;
    }

    return {
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
    };
  };

  const processChartData = (data) => {
    if (!data || !Array.isArray(data)) {
      return { dates: [], sales: [], orders: [] };
    }

    const dates = data.map((item) => {
      const date = new Date(item.date);
      return date.toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
      });
    });

    const sales = data.map((item) => item.sales || 0);
    const orders = data.map((item) => item.orders || 0);

    return { dates, sales, orders };
  };

  const fetchData = async () => {
    const dateRange = getDateRange();

    if (!dateRange) return;
    

    try {
      const response = await salesOverTime(
        dateRange.startDate,
        dateRange.endDate
      );

      if (response.isSuccess && response.result) {
        const processedData = processChartData(response.result);
        setChartData(processedData);
      } else {
        console.error("Error en la respuesta:", response.message);
        setChartData({ dates: [], sales: [], orders: [] });
      }
    } catch (err) {
      console.error("Error al cargar datos:", err);
      setChartData({ dates: [], sales: [], orders: [] });
    }
  };

  useEffect(() => {
    if (timeOption === "custom" && (!customStartDate || !customEndDate)) {
      return;
    }
    fetchData();
  }, [timeOption, customStartDate, customEndDate]);

  const getDateInfo = () => {
    const today = new Date();

    let weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    const weekStartDay = weekStart.getDate();
    const weekStartMonth = weekStart.toLocaleString("es-ES", { month: "long" });

    const currentMonthName = today.toLocaleString("es-ES", { month: "long" });
    const currentYearNumber = today.getFullYear();

    let lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    const lastMonthName = lastMonth.toLocaleString("es-ES", { month: "long" });

    let lastYear = new Date();
    lastYear.setFullYear(lastYear.getFullYear() - 1);
    const lastYearNumber = lastYear.getFullYear();

    return {
      weekStartDay,
      weekStartMonth,
      currentMonthName,
      currentYearNumber,
      lastMonthName,
      lastYearNumber,
      today,
    };
  };

  const dateInfo = getDateInfo();

  const getTitle = () => {
    switch (timeOption) {
      case "lastWeek":
        return `los últimos 7 días (${dateInfo.weekStartDay} de ${dateInfo.weekStartMonth} - hoy)`;
      case "currentMonth":
        return `${dateInfo.currentMonthName} ${dateInfo.currentYearNumber}`;
      case "lastMonth":
        return `${dateInfo.lastMonthName} ${dateInfo.currentYearNumber}`;
      case "lastYear":
        return `${dateInfo.lastYearNumber}`;
      case "custom":
        if (customStartDate && customEndDate) {
          const start = new Date(customStartDate).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });
          const end = new Date(customEndDate).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });
          return `${start} - ${end}`;
        }
        return "rango personalizado";
      default:
        return dateInfo.currentMonthName;
    }
  };

  return (
    <div className="p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif text-amber-900">
          Ventas de <span className="font-bold">{getTitle()}</span>
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Clock className="w-5 h-5 text-amber-700 flex-shrink-0" />
            <Select
              id="timeRange"
              value={timeOption}
              onChange={(e) => setTimeOption(e.target.value)}
              sizing="md"
              className="w-full sm:w-auto min-w-[200px]"
            >
              <option value="lastWeek">Últimos 7 días</option>
              <option value="currentMonth">Mes actual</option>
              <option value="lastMonth">Mes pasado</option>
              <option value="lastYear">Año pasado</option>
              <option value="custom">Personalizado</option>
            </Select>
          </div>
        </div>
      </div>

      {timeOption === "custom" && (
        <div className="bg-amber-50 dark:bg-gray-800 p-4 rounded-lg border-2 border-amber-200 dark:border-amber-900 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-amber-700" />
            <Label className="text-amber-900 dark:text-amber-100 font-semibold">
              Selecciona el rango de fechas
            </Label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate" className="mb-2 block text-sm">
                Fecha de inicio
              </Label>
              <Datepicker
                id="startDate"
                language="es-MX"
                labelTodayButton="Hoy"
                labelClearButton="Limpiar"
                onChange={(date) => setCustomStartDate(date)}
                maxDate={customEndDate || new Date()}
              />
            </div>

            <div>
              <Label htmlFor="endDate" className="mb-2 block text-sm">
                Fecha de fin
              </Label>
              <Datepicker
                id="endDate"
                language="es-MX"
                labelTodayButton="Hoy"
                labelClearButton="Limpiar"
                onChange={(date) => setCustomEndDate(date)}
                minDate={customStartDate}
                maxDate={new Date()}
              />
            </div>
          </div>

          {customStartDate && customEndDate && (
            <div className="mt-4 p-3 bg-white dark:bg-gray-700 rounded-md border border-amber-300 dark:border-amber-700">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Período seleccionado:</span>{" "}
                {new Date(customStartDate).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}{" "}
                -{" "}
                {new Date(customEndDate).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 min-h-[400px]">
        {error ? (
          <div colSpan={4} className="text-center py-12">
            <p className="text-red-500 font-medium">
              Error al cargar esta información
            </p>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center h-[400px]">
            <p className="text-gray-500 dark:text-gray-400">
              Cargando datos...
            </p>
          </div>
        ) : chartData.dates.length > 0 ? (
          <div>
            <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-4">
              Ventas: {getTitle()}
            </h3>
            <LineChart
              dataset={chartData.dates.map((date, i) => ({
                date,
                sales: chartData.sales[i],
              }))}
              xAxis={[
                {
                  id: "x-axis",
                  dataKey: "date",
                  scaleType: "band",
                  label: "Fecha",
                },
              ]}
              yAxis={[
                { id: "y-axis", scaleType: "linear", label: "Ventas ($)" },
              ]}
              series={[
                {
                  id: "sales-series",
                  dataKey: "sales",
                  label: "Ventas ($)",
                  color: "#b45309",
                  area: true, 
                  showMark: true, 
                },
              ]}
              height={400}
              margin={{ top: 20, right: 20, bottom: 50, left: 60 }}
              axisHighlight={{ x: "none", y: "none" }}
            />
          </div>
        ) : (
          <div className="flex items-center justify-center h-[400px]">
            <p className="text-gray-500 dark:text-gray-400">
              No hay datos disponibles para:{" "}
              <span className="font-bold text-amber-700">{getTitle()}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
