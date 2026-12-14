import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1033] via-[#1a1a6e] to-[#4c1d95] px-4 py-10">
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -top-32 -left-32 -z-10 size-[28rem] rounded-full bg-indigo-500/30 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 -bottom-40 -z-10 size-[30rem] rounded-full bg-fuchsia-500/25 blur-3xl" aria-hidden="true" />

            <Link href="/" className="flex flex-col items-center text-center">
                <img src="/logo.png" alt="SDO LOI System logo" className="size-20 rounded-full bg-white object-cover shadow-2xl ring-4 ring-white/20" />
                <span className="mt-4 text-2xl font-extrabold tracking-tight text-white">SDO LOI System</span>
                <span className="mt-1 text-[0.82rem] text-indigo-200/80">Schools Division Office · Letter of Intent requests</span>
            </Link>

            <div className="mt-8 w-full overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/30 sm:max-w-md">
                <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" aria-hidden="true" />
                <div className="px-7 py-7">{children}</div>
            </div>
        </div>
    );
}
