import { Clock, Users } from "lucide-react";
import type { TravelPackage } from "../types";
import { formatCurrency } from "../utils/currency";

interface PackageCardProps {
    travelPackage: TravelPackage;
    destinationName: string;
    onBook: () => void;
}

export default function PackageCard({
    travelPackage,
    destinationName,
    onBook,
}: PackageCardProps) {
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:translate-y-1 hover:shadow-lg">
            <div className="relative h-48">
                <img 
                src={"image" in travelPackage && typeof travelPackage.image === "string" ? travelPackage.image : ""}
                alt={travelPackage.title}
                loading="lazy"
                className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
                    {destinationName}
                </span>
            </div>

            <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">{travelPackage.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{travelPackage.description}</p>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                        <Clock size={15} />
                        {travelPackage.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Users size={15}/>
                        {travelPackage.availableSeats} seats
                    </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                        <p className="text-xs text-slate-500">Starting from</p>
                        <p className="text-lg font-bold text-emerald-700"> {formatCurrency(Number(travelPackage.price))} </p>
                        <p className="text-xs">per person</p>
                    </div>

                    <button 
                    onClick={onBook}
                    disabled={Number(travelPackage.availableSeats) < 1}
                    className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cusor-not-allowed disabled:bg-slate-300"
                    >
                        Book now
                    </button>
                </div>
            </div>
        </article>
    );
}