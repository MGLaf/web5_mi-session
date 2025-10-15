import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import {user} from "./auth-schema";

export const seriesFavorites = sqliteTable("series_favorites", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    serieId: text("serie_id").notNull(),
    createdAt: text("created_at").notNull().default(sql`(current_timestamp)`),
});

// export const likes = sqliteTable **************** faire au ou après le prochain cours
// likes {
//     id, likerId, likedId
// }