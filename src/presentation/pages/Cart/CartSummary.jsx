import { Card, Button } from 'flowbite-react'

export default function CartSummary({ total, subtotal, iva }) {
  return (
    <Card className="sticky top-8 w-full sm:w-80">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 truncate">
        Resumen
      </h2>

      <div className="space-y-3 mb-6 min-w-0">
        <div className="flex justify-between text-gray-600 min-w-0">
          <span className="truncate">Subtotal</span>
          <span className="truncate">${subtotal.toLocaleString("es-MX")}</span>
        </div>
        <div className="flex justify-between text-gray-600 min-w-0">
          <span className="truncate">Envío</span>
          <span className="truncate">Por calcular</span>
        </div>
        <div className="flex justify-between text-gray-600 min-w-0">
          <span className="truncate">IVA (16%)</span>
          <span className="truncate">Por calcular{/*${Math.round(iva).toLocaleString("es-MX")}*/}</span>
        </div>
        <div className="border-t pt-3 mt-3">
          <div className="flex justify-between text-xl font-bold text-gray-900 min-w-0">
            <span className="truncate dark:text-white">Total</span>
            <span className="truncate dark:text-white">${Math.round(total).toLocaleString("es-MX")}</span>
          </div>
        </div>
      </div>

      <Button onClick={() => window.location.href = "/checkout"} color="purple" size="lg" className="w-full mb-3">
        Proceder al pago
      </Button>
    </Card>
  )
}
