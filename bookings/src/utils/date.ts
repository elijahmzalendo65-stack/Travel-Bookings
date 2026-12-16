export function getLocalDate(): string {
    const now = new Date();
    const localdate = new Date( now.getTime() - now.getTimezoneOffset() * 60000);

    return localdate.toISOString().slice(0, 10);
}

export function formatDate(date: string): string {
    if (!date) return "Not set"

    return new Date('${date} T00:00:00').toLocaleDateString("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric",
    } );
}