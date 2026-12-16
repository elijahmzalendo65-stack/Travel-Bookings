import { useState } from "react";
import { CalendarDays, User, X } from "lucide-react";
import type { BookingInput, TravelPackage } from "../types";
import { formatCurrency } from "../utils/currency";
import { getLocalDate } from "../utils/date";

interface BookingFormProps {
    travelPackage: TravelPackage;
    destinationName: string;
    onClose: () => void;
    onSubmit: (input: BookingInput) => void;
}

export default function BookingForm({
    travelPackage,
    destinationName,
    onClose,
    onSubmit,
}: BookingFormProps) {
    const [form, setForm] = useState({
        customerName: "",
        email: "",
        phone: "",
        travelDate: "",
        travellers: 1,
    });

    const [error, setError] = useState("");
    const total = Number(travelPackage.price) * form.travellers;

    function handleSubmit(event: React.FormEvent<HTMLElement>) {
        event.preventDefault();
        setError("");

        if (!form.customerName.trim() || !form.email.trim() || !form.phone.trim()) {
            setError("Please complete all customer details.");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            setError("Please enter a valid email.");
            return;
        }

        if (!/^[0-9+\s()-]{7, 20}}$/.test(form.phone)) {
            setError("Please enter a valid phone number.");
            return;
        }

        if (!form.travelDate || form.travelDate < getLocalDate()) {
            setError("Please select today or a future travel date.");
            return;
        }

        if (form.travellers < 1 || form.travellers > Number(travelPackage.availableSeats)) {
            setError(`You can book between 1 and ${Number(travelPackage.availableSeats)} travellers.`);
            return;
        }

        onSubmit({
            ...form,
            packageId: travelPackage.id,
            totalPrice: total,
        });
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
            <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Book your trip</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            {destinationName} - {travelPackage.title}
                        </p>
                    </div>

                    <button
                    onClick={onClose}
                    aria-label="Close booking form"
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={21}/>
                    </button>
               </div>

               <form 
               onSubmit={handleSubmit}
               className="space-y-5 p-5 sm:p-6"
               >
                <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="font-semibold text-emerald-900">
                        {travelPackage.duration} . {formatCurrency(Number(travelPackage.price))} per Person
                    </p>
                </div>
 
                <div>
                    <label className="form-label">Full name </label>
                    <input 
                    type={form.customerName} 
                    onChange={(e) => setForm({...form, customerName: e.target.value})}
                    placeholder="Enter your full name"
                    className="from-input"
                    />
                </div>

                <div className="grid gap-4 sm:grip-cols-2">
                    <div>
                        <label className="form-label">Email address</label>
                        <input 
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        placeholder="your@example.com"
                        className="form-input" 
                        />
                    </div>

                    <div>
                        <label className="form-label">Phone number</label>
                        <input 
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value})}
                        placeholder="+2547XX XXX XXX"
                        className="form-input" 
                        />
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className="form-label">
                            <span className="flext items-center gap-2">
                                <CalendarDays size={15} />
                                Travel date
                            </span>
                        </label>
                        <input
                        required 
                        type="date"
                        min={getLocalDate()}
                        value={form.travelDate}
                        onChange={(e) => setForm({ ...form, travelDate: e.target.value})} 
                        className="form-input"
                        />
                    </div>

                    <div>
                        <label className="form-label">
                            <span className="flex items-center gap-2">
                                <User size={15}/>
                                Travellers
                            </span>
                        </label>
                        <input
                        required 
                        type="number"
                        min={1}
                        max={travelPackage.availableSeats} 
                        value={form.travellers}
                        onChange={(e) => setForm({
                            ...form,
                            travellers: Math.max(1, Number(e.target.value)),
                        })}
                        className="form-input"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                    <div>
                        <p className="text-sm text-slate-500">Estimated total</p>
                        <p className="text-xs text-slate-400">{form.travellers}(s)</p>
                    </div>
                    <p className="text-xl font-bold text-emerald-700">{formatCurrency(total)}</p>
                </div>

                {error&& (
                    <p 
                    role="alert"
                    className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}
                    </p>
                ) }
                <button 
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-3.5 font-semibold text-white transition hover:bg-emerald-700"
                >
                    Subimt
                </button>
                <p className="text-center text-xs text-slate-400">
                    Submitting a booking request does nt process a payment
                </p>
               </form>
            </div>
        </div>
    );
}