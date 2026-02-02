import { Bell, User } from 'lucide-react';

export function Header() {
    return (
        <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 rounded-full bg-red-600/10 px-3 py-1 text-xs font-medium text-red-500">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    LIVENOW
                </div>
                <h2 className="text-sm font-semibold text-zinc-100 hidden sm:block">
                    Monaco Grand Prix - Main Race
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <button className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100">
                    <Bell className="h-5 w-5" />
                </button>
                <button className="flex items-center gap-2 rounded-full bg-zinc-900 p-1 pr-3 transition-colors hover:bg-zinc-800">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-zinc-400">
                        <User className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium text-zinc-200">User</span>
                </button>
            </div>
        </header>
    );
}
