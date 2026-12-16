export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KEs",
        maximumFractionDigits: 0,
    }).format(amount);
}