"use client";

import * as React from "react";
import { Link, usePage, router } from "@inertiajs/react";

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

import {
    SidebarProvider,
    SidebarInset,
    SidebarTrigger,
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarRail,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
} from "@/components/animate-ui/components/radix/sidebar";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/animate-ui/components/radix/dropdown-menu";

import { ChevronsUpDown, CheckCircle2, ClipboardList, Layers3, LogOut, Settings2, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";

const sections = [
    {
        label: "Overview",
        items: [
            { route: "requests.index", label: "All LOI Requests", icon: Layers3, count: "all", dot: "bg-indigo-400" },
        ],
    },
    {
        label: "Workflow",
        items: [
            { route: "requests.requested", label: "Requested", icon: ClipboardList, count: "requested", dot: "bg-amber-400" },
            { route: "requests.processing", label: "Processing", icon: Settings2, count: "processing", dot: "bg-sky-400" },
            { route: "requests.completed", label: "Completed", icon: CheckCircle2, count: "completed", dot: "bg-emerald-400" },
        ],
    },
];

const initials = (name = "U") =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "U";

export const AuthenticatedLayout = ({ breadcrumbs, children }) => {
    const breadcrumbProps = {
        parent: "SDO LOI System",
        current: "",
        ...breadcrumbs,
    };
    const isMobile = useIsMobile();
    const { auth, requestCounts = {} } = usePage().props;
    const user = auth?.user;

    return (
        <SidebarProvider>
            <Sidebar
                collapsible="icon"
                className="border-r-0 [&_[data-sidebar=sidebar]]:bg-gradient-to-b [&_[data-sidebar=sidebar]]:from-[#0b1033] [&_[data-sidebar=sidebar]]:via-[#111a4a] [&_[data-sidebar=sidebar]]:to-[#1a1150]"
                style={{
                    "--sidebar": "#0b1033",
                    "--sidebar-foreground": "#cbd5e1",
                    "--sidebar-primary": "#6366f1",
                    "--sidebar-primary-foreground": "#ffffff",
                    "--sidebar-accent": "rgba(255,255,255,0.08)",
                    "--sidebar-accent-foreground": "#ffffff",
                    "--sidebar-border": "rgba(255,255,255,0.08)",
                    "--sidebar-ring": "#818cf8",
                }}
            >
                <SidebarHeader className="px-3 pt-4">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg" className="cursor-default px-2 hover:bg-transparent">
                                <img
                                    src="/logo.png"
                                    alt="SDO LOI System logo"
                                    className="size-9 shrink-0 rounded-xl bg-white object-cover ring-2 ring-white/20"
                                />
                                <div className="grid flex-1 text-left leading-tight">
                                    <span className="truncate text-[0.95rem] font-bold text-white">SDO LOI System</span>
                                    <span className="truncate text-[0.7rem] text-indigo-200/70">Schools Division Office</span>
                                </div>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarHeader>

                <SidebarContent className="px-2">
                    {sections.map((section) => (
                        <SidebarGroup key={section.label} className="pt-4">
                            <SidebarGroupLabel className="px-3 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-indigo-200/50">
                                {section.label}
                            </SidebarGroupLabel>
                            <SidebarMenu className="gap-1">
                                {section.items.map(({ route: name, label, icon: Icon, count, dot }) => (
                                    <SidebarMenuItem key={name}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={route().current(name)}
                                            tooltip={label}
                                            className="h-10 rounded-xl px-3 text-[0.85rem] font-medium text-slate-300 transition-all hover:bg-white/8 hover:text-white data-[active=true]:bg-gradient-to-r data-[active=true]:from-indigo-500 data-[active=true]:to-violet-500 data-[active=true]:font-semibold data-[active=true]:text-white data-[active=true]:shadow-lg data-[active=true]:shadow-indigo-950/50"
                                        >
                                            <Link href={route(name)}>
                                                <Icon className="size-[1.05rem]" />
                                                <span className="min-w-0 flex-1 truncate">{label}</span>
                                                <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[0.7rem] font-semibold tabular-nums text-white">
                                                    <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
                                                    {requestCounts[count] ?? 0}
                                                </span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroup>
                    ))}
                </SidebarContent>

                <SidebarFooter className="border-t border-white/10 p-3">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <SidebarMenuButton
                                            size="lg"
                                            className="h-12 w-full min-w-0 rounded-xl px-2 text-slate-200 hover:bg-white/8 data-[state=open]:bg-white/10"
                                        />
                                    }
                                >
                                    <Avatar className="size-8 rounded-lg">
                                        <AvatarImage src={user?.avatar} alt={user?.name || "User"} className="object-cover" />
                                        <AvatarFallback className="rounded-lg bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-xs font-bold text-white">
                                            {initials(user?.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="grid min-w-0 flex-1 text-left leading-tight">
                                        <span className="truncate text-[0.82rem] font-semibold text-white">{user?.name || "User"}</span>
                                        <span className="truncate text-[0.7rem] text-slate-400">{user?.email || ""}</span>
                                    </div>
                                    <ChevronsUpDown className="ml-auto size-4 text-slate-400" />
                                </DropdownMenuTrigger>

                                <DropdownMenuContent
                                    className="min-w-52 max-w-[95vw] rounded-xl"
                                    side={isMobile ? "bottom" : "right"}
                                    align="end"
                                    sideOffset={6}
                                >
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel className="p-0 font-normal">
                                            <div className="flex min-w-0 items-center gap-2 px-1 py-1.5 text-left">
                                                <Avatar className="size-8 rounded-lg">
                                                    <AvatarImage src={user?.avatar} alt={user?.name || "User"} className="object-cover" />
                                                    <AvatarFallback className="rounded-lg bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-xs font-bold text-white">
                                                        {initials(user?.name)}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="grid min-w-0 flex-1 leading-tight">
                                                    <span className="truncate text-sm font-semibold">{user?.name || "User"}</span>
                                                    <span className="truncate text-xs text-muted-foreground">{user?.email || ""}</span>
                                                </div>
                                            </div>
                                        </DropdownMenuLabel>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => router.visit(route("profile.edit"))} className="cursor-pointer">
                                        <UserRound />
                                        Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        onClick={() => router.post(route("logout"))}
                                        className="cursor-pointer text-rose-600 focus:text-rose-700"
                                    >
                                        <LogOut />
                                        Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>

                <SidebarRail />
            </Sidebar>

            <SidebarInset className="min-w-0 bg-transparent">
                <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1 text-slate-500 hover:text-indigo-600" />
                        <Separator orientation="vertical" className="mr-2 h-4" />
                        <Breadcrumb>
                            <BreadcrumbList className="text-[0.8rem]">
                                <BreadcrumbItem className="hidden md:block">
                                    <BreadcrumbLink href={breadcrumbProps.parentHref ?? "#"}>
                                        {breadcrumbProps.parent}
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator className="hidden md:block" />
                                <BreadcrumbItem>
                                    <BreadcrumbPage className="font-semibold text-slate-900">
                                        {breadcrumbProps.current}
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <div className="mx-auto w-full max-w-[1400px] flex-1">{children}</div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default AuthenticatedLayout;
