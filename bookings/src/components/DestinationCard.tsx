import {MapPin} from "lucide-react";
import type { Destination } from "../types";

interface DestinationCardProps {
    destination: Destination;
    onExplore: () => void;
}

export default function DestinationCard({
    destination,
    onExplore,
}: DestinationCardProps) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="relative h-48 overflow-hidden">
                <img 
                src={destination.image}
                alt={destination.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
                Kenya
                </span>
            </div>

            <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-emerald-700">
                    <MapPin size={14} />
                    {destination.county}
                </div>

                <h3 className="mt-2 text-lg font-bold text-slate-900">{destination.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{destination.description}</p>
                <button
                onClick={onExplore}
                className="mt-4 w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg emerald-700"
                >
                    Explore packages
                </button>
            </div>
        </article>
    )
}