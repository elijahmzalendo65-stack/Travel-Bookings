import { useMemo, useState } from "react";
import {
  CalendarCheck,
  Compass,
  MapPin,
  Wallet,
  ArrowRight,
  Plane,
  Plus,
  Download
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import DestinationCard from "./components/DestinationCard";
import PackageCard from "./components/PackageCard";
import BookingForm from "./components/BookingForm";
import BookingTable from "./components/BookingTable";
import BookingFilters from "./components/BookingFilters";

import { destinations } from "./data/destination";
import { travelPackages } from "./data/packages";
import { useBookings } from "./hooks/useBookings";

import type { BookingInput, TravelPackage } from "./types";
import { formatCurrency } from "./utils/currency";
import { formatDate, getLocalDate } from "./utils/date";

type Page = "dashboard" | "destination" | "packages" | "bookings";

const pageTitles : Record<Page, string> = {
  dashboard: "Dashboard",
  destination: "Explore Destiantions",
  packages: "Travel Package",
  bookings: "My Bookings",
};

export default function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [sidebarOpen, setSideBarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [bookingSearch, setBookingSearch] = useState("");
  const [bookingStatus, setBookingStatus] = useState("All");
  const [selectedDestination, setSelectedDestination] = useState("All")
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);

  const {
    bookings,
    addBooking,
    updateBookingStatus,
    deleteBooking,
  } = useBookings();

  const today = getLocalDate();

const upcomingBookings = bookings.filter( (booking) => booking.travelDate >= today && booking.status !== "Cancelled" );

const confirmedBookings = bookings.filter( (booking) => booking.status === "Confirmed");

const totalSpending = confirmedBookings.reduce( (sum, booking) => sum + booking.totalPrice, 0 );

const filteredDestination = useMemo(() => {
  return destinations.filter((destination) => '${destination.name}$ {destination.conty}' .toLowerCase() .includes(search.toLowerCase()) );

}, [search] );

const filteredPackages = useMemo(() => {
  return travelPackages.filter((item) => {
    const destination = destinations.find( (place) => place.id === item.destinationId );

      const matchesDestination = selectedDestination === "All" || item.destinationId === selectedDestination;
    const matchesSearch = destination?.name
      .toLowerCase()
      .includes(search.toLowerCase()) ?? false;

    return matchesSearch && matchesDestination;
  });
}, [search, selectedDestination]);

const filterBookings = useMemo(() => {
  return bookings.filter((booking) => {
    const matchesSearch = [
      booking.customerName,
      booking.bookingReference,
      booking.destinationName,
      booking.packageName,
      booking.email,
    ]
    .join(" ")
    .toLowerCase()
    .includes(bookingSearch.toLowerCase());

    const matchesStatus = booking.status == bookingStatus;

    return matchesSearch && matchesStatus;
  } );
}, [bookings, bookingSearch, bookingStatus]  );

function openPackages(destinationId: string = "All"): void {
  setSelectedDestination(destinationId);
  setSearch("");
  setActivePage("packages");
}

function handleBooking(input: BookingInput) {
  try {
    addBooking(input);
    setSelectedPackage(null)
    setActivePage("bookings");

    window.alert("Booking request submitted successfully!");

  } catch (error) {
    window.alert(error instanceof Error ? error.message : "Unable to create booking.");
  }
}

function exportBookings () {
  if (bookings.length === 0) {
    window.alert("There are no bookings to export.");
  }
  return;
}

const headers = [
  "Reference",
  "Customers",
  "Email",
  "Phone",
  "Destination",
  "Packege",
  "Travel Date",
  "Travellers",
  "Total Price",
  "Status",
];

const escapeCsv = (value: string | number) => {
  let text = String(value);
  
  //Prevent spreadsheet formula execution from untrusted text.
  if (/^[=+\-@]/.test(text)) {
    text= `'${text}'`;
  }
  return `"${text.replace}(/"/g, '""')} "`;
};

const rows = bookings.map((booking) => [
  booking.bookingReference,
  booking.customerName,
  booking.email,
  booking.phone,
  booking.destinationName,
  booking.packageName,
  booking.travelDate,
  booking.travellers,
  booking.totalPrice,
  booking.status,
]
.map(escapeCsv)
.join(",")
);

const csv = [headers.map(escapeCsv).join(","), ...rows].join("\n");
const blob = new Blob(["\uFEFF" +csv], {
  type: "text/csv;charset=utf-8;",
});

const url = URL.createObjectURL(blob);
const link = document.createElement("a");
link.href = url;
link.download = "safari-kenya-bookings.csv";
link.click();
URL.revokeObjectURL(url);
}

function renderDashboard() {
  return (
    <div className="space-y-8">

    </div>
  )
}

