import { Search } from "lucide-react";

interface BookingFiltersProps {
    search: string;
    setSearch: (value: string) => void;
    status: string;
    setStatus: (value: string) => void;
}

export default function BookingFilters({
    search,
    setSearch,
    status,
    setStatus,
}: BookingFiltersProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
                <Search  
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, reference or destination..."
                />
            </div>

            <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="form-input sm:w-38"
            >
                <option value="All">statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancellled">Cancelled</option>
            </select>
        </div>
    );
}