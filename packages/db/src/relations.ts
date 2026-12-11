import { defineRelations } from "drizzle-orm";
import * as schema from "./schema.ts";

export const relations = defineRelations(schema, (r) => {
  return {
    users: {
      sessions: r.many.sessions(),
      profile: r.one.profiles(),
      organizations: r.many.organizations(),
    },

    sessions: {
      user: r.one.users({
        from: r.sessions.userId,
        to: r.users.id,
      }),
    },

    profiles: {
      user: r.one.users({
        from: r.profiles.userId,
        to: r.users.id,
      }),
    },

    organizations: {
      members: r.many.users({
        from: r.organizations.id.through(r.userToOrganization.organizationId),
        to: r.users.id.through(r.userToOrganization.userId),
      }),
    },
  };
});
