CREATE TABLE `feedback` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`topic` text NOT NULL,
	`message` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `feedback_created` ON `feedback` (`created_at`);