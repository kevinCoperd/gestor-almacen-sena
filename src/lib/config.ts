export const configNegocio = {
  nombre: process.env.NEXT_PUBLIC_NOMBRE_NEGOCIO ?? "Gestor de Almacén",
  moneda: process.env.NEXT_PUBLIC_MONEDA ?? "COP",
  locale: process.env.NEXT_PUBLIC_LOCALE ?? "es-CO",
};

export function formatearMoneda(valor: number): string {
  return new Intl.NumberFormat(configNegocio.locale, {
    style: "currency",
    currency: configNegocio.moneda,
    maximumFractionDigits: 0,
  }).format(valor);
}
