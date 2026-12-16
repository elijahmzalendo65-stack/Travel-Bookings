import { Eye, Trash2 } from "lucide-react";
import type { Booking, BookingsStatus } from "../types";
import { formatCurrency } from "../utils/currency";
import { formatDate } from "../utils/date";

interface BookingTableProps {
    bookings: Booking[];
    onStatusChange: (id: string, status: BookingsStatus) => void;
    onDelete: (id: string) => void;
}

function StatusBadge({ status }: { status: BookingsStatus }) {
    const styles: Record<BookingsStatus, string> = {
        Pending: "bg-amber-50 text-amber-700",
        Confirmed: "bg-emerald-50 text-emerald-700",
        Cancelled: "bg-red-50 text-red-700",
    };

    return (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
            {status}
        </span>
    );
}

export default function BookingTable({
    bookings,
    onStatusChange,
    onDelete,
}: BookingTableProps) {
    if (bookings.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="font-semibold text-slate-700">No bookings found</p>
                <p className="mt-1 text-sm text-slate-500">Try changing your search or create a new booking</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-slate-500 text-xs uppercase text-slate-500">
                    <tr>
                        <th className="px-5 py-4">Booking reference</th>
                        <th className="px-5 py-4">Customer</th>
                        <th className="px-5 py-4">Destination</th>
                        <th className="px-5 py-4">Travel date</th>
                        <th className="px-5 py-4">Travellers</th>
                        <th className="px-5 py-4">Total</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                    {bookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-slate-50">
                            <td className="px-5 py-4 font-semibold text-emerald-700">{booking.bookingReference} </td>

                            <td className="px-5 py-4">
                                <p className="font-semibold text-slate-800"> {booking.customerName}</p>
                                <p className="text-xs text-slate-500"> {booking.email}</p>
                            </td>

                            <td className="px-5 py-4">
                                <p className="font-medium text-slate-800"> {booking.destinationName}</p>
                                <p className="text-xs text-slate-500"> {booking.packageName} </p>
                            </td>

                            <td className="px-5 py-4 text-slate-600">
                                {formatDate(booking.travelDate)}
                            </td>

                            <td className="px-5 py-4 text-slate600">
                                {booking.travellers}
                            </td>
                            
                            <td className="px-5 py-4 font-semibold text-slate-800">
                                {formatCurrency(booking.totalPrice)}
                            </td>

                            <td className="px-4 py-5">
                                <div className="flex items-center gap-2">
                                    <StatusBadge status={booking.status} />
                                    <select
                                    aria-label={'Change status for $ {booking.bookingReference}'}
                                    onChange={(e) => onStatusChange( booking.id, e.target.value as BookingsStatus)}
                                    className="max-w w-28 rounde-lg border-border-slate-200 px-2 py-2 text-xs outline-none focus: border-emerald-500"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Confirmed">Confirmed</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>

                                    <button 
                                    title="View booking"
                                    onClick={() => window.alert('Booking: $ {booking.bookingReference} \nCustomer: ${booking.customerName} \nPhone: ${booking.phone}')}
                                    className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700"
                                    >
                                        <Eye size={15}/>
                                    </button>

                                    <button
                                        title="Delete booking"
                                        onClick={() => {
                                            if (window.confirm("Delete this booking permanently?")) {
                                                onDelete(booking.id);
                                            }
                                        }}
                                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}