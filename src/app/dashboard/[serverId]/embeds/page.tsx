import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { EmbedBuilderForm } from "@/components/forms/embed-builder-form";
import { EmbedTemplates } from "@/components/embed-templates";

interface EmbedsPageProps {
  params: {
    serverId: string;
  };
}

export default async function EmbedsPage({ params }: EmbedsPageProps) {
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


      <div className="mt-8 space-y-8">
        <EmbedBuilderForm serverId={params.serverId} />
        <EmbedTemplates serverId={params.serverId} />
      </div>
    </div>
  );
}
