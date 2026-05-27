import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { DashboardPageClient } from "./page-client";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const managedGuilds = guilds.filter((g) => g.owner || hasManagePermission(g.permissions));

  return <DashboardPageClient guilds={managedGuilds} />;
}
