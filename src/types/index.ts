import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      discordId?: string;
      accessToken?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}
