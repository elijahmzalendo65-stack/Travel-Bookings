import {
    Compass,
    LayoutDashboard,
    MapPin,
    Ticket,
    X,
} from "lucide-react";

export type Page = 
| "dashboard"
| "destinations"
| "packages"
| "bookings";

interface SidebarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
    open: boolean;
    onClose: () => void;
}

const navigation = [
    {id: "dashboard", label: "Dashbord", icon: LayoutDashboard},
    {id: "destinations", label: "Destinations", icon: MapPin},
    {id: "packages", label: "Travel Packages", icon: Compass },
    {id: "bookings", label: "My Bookings", icon: Ticket}
] as const;

export default function Sidebar({
    activePage,
    setActivePage,
    open,
    onClose,
}: SidebarProps) {
    return (
        <>
            {open && (
                <button
                    aria-label="Close navigation"
                    onClick={onClose}
                    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0
                     ${open ? "translate-x-0" : "-translate-x-full"
                        
                     }`}
            >
                <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center rounded-xl bg-emerald-600 text-white">
                            <Compass size={23} />
                        </div>
                    </div>
                    <div>
                       <h1 className="text-lg font-bold text-slate-900">Safari Kenya</h1>
                       <p className="text-xs text-slate-500">Explore. Discover. Travel</p>
                    </div>
                </div>

                <button
                onClick={onClose}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                aria-label="Close sidebar" 
                >
                    <X size={20} />
                </button>
                <div/>

                <div className="px-4 pt-7 ">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Main menu
                    </p>

                    <nav className="space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            const isActive = activePage === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => {
                                        setActivePage(item.id);
                                        onClose();
                                    }}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-emerald-50 text-emerald-700"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                    }`}
                                >
                                    <Icon size={19} />
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto p-4">
                    <div className="rounded-2xl bg-emerald-50 p-4">
                        <p className="font-semibold text-emrald-900">Discover Kenya</p>
                        <p className="mt-1 text-xs leading-5 text-emerald-700"></p>
                    </div>
                </div>
            </aside>
        </>
    );
}






