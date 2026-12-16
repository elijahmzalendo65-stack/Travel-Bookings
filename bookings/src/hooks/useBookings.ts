import { useEffect, useState } from "react";
import type { Booking, BookingInput, BookingsStatus } from "../types";
import { getBookings, saveBookings } from "../utils/storage";
import { travelPackages } from "../data/packages";


export function useBookings() {
    const [bookings, setBookings] = useState<Booking[]>(getBookings); 

    useEffect(() => {
        saveBookings(bookings);
    }, [bookings]);

    function addBooking(input: BookingInput) {
        const selectedPackage = travelPackages.find( (item) => item.id === input.packageId );

        if(!selectedPackage) {
            throw new Error("Selected travel package was not found.");
        }

        if (input.travellers < 1) {
            throw new Error("At least one traveller is required.");
        }

        const destinationNames: Record<string, string> = {
            d1: "Maasi Mara",
            d2: "Diani Beach",
            d3: "Amboseli",
            d4: "Lake Naivasha",
            d5: "Mount Kenya",
            d6: "Nairobi National Park",
        };

        const booking = {
            ...input,
            id: crypto.randomUUID(),
            bookingReference: `SK-${Date.now().toString().slice(-7)}`,
            destinationName: destinationNames[selectedPackage.destinationId] ?? "Kenya",
            packageName: selectedPackage.title,
            totalPrice: Number(selectedPackage.price) * input.travellers,
            status: "Pending",
            createAt: new Date().toISOString(),
        } as Booking;

        setBookings((current) => [booking, ...current]);
    }

    function updateBookingStatus(id: string, status: BookingsStatus) {
        setBookings((current) =>
            current.map((booking) =>
                booking.id === id ? { ...booking, status } : booking,
            ),
        );
    }
    function deleteBooking(id: string) 
    {
        setBookings((current) => current.filter((booking) =>  booking.id !==id)
        );
    }

    return {
        bookings,
        addBooking,
        updateBookingStatus,
        deleteBooking,
    };
}
 
