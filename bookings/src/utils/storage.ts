import type { Booking } from "../types";

const STORAGE_KEY = "safari_kenya_bookings";

export function getBookings():  Booking[] {
    try{
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return [];

        const parsed: unknown = JSON.parse(saved);

        return Array.isArray(parsed) ? (parsed as Booking[]): [];
    } catch {
        return [];
    }
}

export function saveBookings(bookings: Booking[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}