import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getUserGuilds, hasManagePermission } from "@/lib/discord";
import { TicketConfigForm } from "@/components/forms/ticket-config-form";
import { TicketList } from "@/components/ticket-list";

interface TicketsPageProps {
  params: {
    serverId: string;
  };
}

export default async function TicketsPage({ params }: TicketsPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    redirect("/");
  }

  const guilds = await getUserGuilds(session.user.accessToken);
  const guild = guilds.find((g) => g.id === params.serverId);

  if (!guild || (!guild.owner && !hasManagePermission(guild.permissions))) {
    redirect("/dashboard");
  }

  let ticketConfig = await prisma.ticketConfig.findUnique({
    where: { guildId: params.serverId },
  });

  if (!ticketConfig) {
    await prisma.guild.upsert({
      where: { id: params.serverId },
      create: {
        id: params.serverId,
        name: guild.name,
        icon: guild.icon,
      },
      update: {},
    });

    ticketConfig = await prisma.ticketConfig.create({
      data: {
        guildId: params.serverId,
      },
    });
  }

  const tickets = await prisma.ticket.findMany({
    where: { guildId: params.serverId },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{guild.name}</h1>
      </div>


      <div className="mt-8 space-y-8">
        <TicketConfigForm serverId={params.serverId} initialConfig={ticketConfig} />
        <TicketList tickets={tickets} serverId={params.serverId} />
      </div>
    </div>
  );
}
