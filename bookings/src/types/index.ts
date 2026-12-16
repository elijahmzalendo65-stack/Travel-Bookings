export type BookingsStatus = "Pending" | "Confirmed" | "Cancelled";

export interface Destination {
    id: string;
    name: string;
    county: string;
    description: string;
    image: string;
}

export interface TravelPackage {
    id: string;
    destinationId: string;
    title: string;
    description: string;
    duration: string;
    price: string;
    availableSeats: string;
}

export interface Booking {
    id: string;
    bookingReference: string;
    customerName: string;
    email: string;
    phone: string;
    packageId: string;
    destinationName: string;
    packageName: string;
    travelDate: string;
    travellers: number;
    totalPrice: number;
    status: BookingsStatus;
    createAt: string;
}

export type BookingInput = Omit<Booking,
"id" | "bookingReference" | "destinationName" | "packageName" | "status" | "createAt"
>;