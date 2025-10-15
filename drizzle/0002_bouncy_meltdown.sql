PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_series_favorites` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` text NOT NULL,
	`serie_slug` text NOT NULL,
	`created_at` text DEFAULT (current_timestamp) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_series_favorites`("id", "user_id", "serie_slug", "created_at") SELECT "id", "user_id", "serie_slug", "created_at" FROM `series_favorites`;--> statement-breakpoint
DROP TABLE `series_favorites`;--> statement-breakpoint
ALTER TABLE `__new_series_favorites` RENAME TO `series_favorites`;--> statement-breakpoint
PRAGMA foreign_keys=ON;