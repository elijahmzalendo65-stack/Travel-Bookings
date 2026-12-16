import { Bell, Menu, Search } from "lucide-react";

interface HeaderProps {
    title: string;
    onMenuClick: () => void;
    searchValue: string;
    onSearchChange: (value: string) => void;
}

export default function Header({
    title,
    onMenuClick,
    searchValue,
    onSearchChange,
}: HeaderProps) {
    return (
        <header className="sticky top-o z-20 flex min-h-20 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
            <div className="flex items-center gap-3">
                <button
                onClick={onMenuClick}
                aria-label="Open navigation"
                className="rounded-lg p-2 text-slate-600 hover:big-slate-100 lg:hidden"
                >
                    <Menu size={22} />
                </button>

                <div>
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl"> {title}</h2>
                <p className="hidden text-xs text-slate-500 sm:block">Welcome to your travel Dashboard.</p>
            </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <div className="relative hidden md:block">
                    <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input 
                    value={searchValue}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search..."
                    className="w-48 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border" 
                    />
                </div>

                <button
                aria-label="Notifications"
                className="relative rounded-xl border border-slate-200 p-2.5 text-slate-200 hover:bg-slate-50"
                >
                    <Bell size={19} />
                </button>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emaerald">
                    SK
                </div>
            </div>
        </header>
    );
} 