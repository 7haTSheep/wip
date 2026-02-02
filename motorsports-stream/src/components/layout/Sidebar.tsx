import Link from 'next/link';
import { Home, Map, Flag, Settings, Tv } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar() {
    return (
        <aside className="w-16 md:w-20 lg:w-64 flex flex-col items-center lg:items-start border-r border-zinc-800 bg-zinc-950 py-6 text-zinc-400">
            <div className="mb-8 flex w-full items-center justify-center lg:justify-start lg:px-6">
                <div className="font-bold text-xl text-red-600 tracking-tighter uppercase hidden lg:block">
                    RaceControl
                </div>
                <Flag className="h-8 w-8 text-red-600 lg:hidden" />
            </div>

            <nav className="flex flex-col gap-2 w-full px-2 lg:px-3">
                <NavItem href="/" icon={Home} label="Live Hub" active />
                <NavItem href="/schedule" icon={Tv} label="Schedule" />
                <NavItem href="/map" icon={Map} label="Track Map" />
                <NavItem href="/standings" icon={Flag} label="Standings" />
            </nav>

            <div className="mt-auto flex flex-col gap-2 w-full px-2 lg:px-3">
                <NavItem href="/settings" icon={Settings} label="Settings" />
            </div>
        </aside>
    );
}

function NavItem({ href, icon: Icon, label, active }: { href: string; icon: any; label: string; active?: boolean }) {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:justify-start justify-center",
                active
                    ? "bg-red-600/10 text-red-500"
                    : "hover:bg-zinc-900 hover:text-zinc-100"
            )}
        >
            <Icon className="h-5 w-5" />
            <span className="hidden lg:inline">{label}</span>
        </Link>
    );
}
