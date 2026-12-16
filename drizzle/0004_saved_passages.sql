CREATE TABLE `savedPassages` (
	`id` text PRIMARY KEY NOT NULL,
	`translationId` text NOT NULL,
	`bookId` text NOT NULL,
	`startChapter` integer NOT NULL,
	`startVerse` integer NOT NULL,
	`endChapter` integer NOT NULL,
	`endVerse` integer NOT NULL,
	`createdAt` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `savedPassages_bookId_idx` ON `savedPassages` (`bookId`);