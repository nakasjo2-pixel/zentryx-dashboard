import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getUserGuilds } from "@/lib/discord";
import { DashboardLayoutClient } from "@/components/dashboard-layout-client";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);

  return (
    <DashboardLayoutClient guilds={guilds}>
      {children}
    </DashboardLayoutClient>
  );
}
