import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";

interface AnalyticsPageProps {
  params: {
    serverId: string;
  };
}

export default async function AnalyticsPage({ params }: AnalyticsPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8">
        <AnalyticsDashboard serverId={params.serverId} />
      </div>
    </div>
  );
}
