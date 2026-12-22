ALTER TABLE `feedback` ADD `delivery` text DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `feedback` ADD `attempted_at` text;