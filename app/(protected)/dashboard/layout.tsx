// import { requireAuth } from "@/features/auth/actions";
import { requireAuth } from "@/app/features/actions";
import { DashboardShell } from "@/app/features/dashboard/components/dashboard-shell";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await requireAuth();

    return (
        <DashboardShell user={session.user} plan="Pro">
            {children}
        </DashboardShell>
    );
}
