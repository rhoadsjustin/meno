CREATE TABLE `readingSessions` (
	`id` text PRIMARY KEY NOT NULL,
	`translationId` text NOT NULL,
	`bookId` text NOT NULL,
	`chapter` integer NOT NULL,
	`startedAt` integer NOT NULL,
	`durationMs` integer NOT NULL,
	`finished` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE INDEX `readingSessions_startedAt_idx` ON `readingSessions` (`startedAt`);