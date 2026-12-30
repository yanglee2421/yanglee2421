CREATE TABLE `organizations` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text
);
--> statement-breakpoint
CREATE TABLE `profile` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`userId` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`userId` integer NOT NULL,
	`expiresAt` integer,
	`createdAt` integer,
	`updatedAt` integer
);
--> statement-breakpoint
CREATE TABLE `userToOrganization` (
	`userId` integer NOT NULL,
	`organizationId` integer NOT NULL,
	CONSTRAINT `userToOrganization_pk` PRIMARY KEY(`userId`, `organizationId`),
	CONSTRAINT `fk_userToOrganization_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`),
	CONSTRAINT `fk_userToOrganization_organizationId_organizations_id_fk` FOREIGN KEY (`organizationId`) REFERENCES `organizations`(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text,
	`email` text,
	`password` text,
	`createdAt` integer,
	`updatedAt` integer
);
--> statement-breakpoint
CREATE INDEX `idx_sessions_expiresAt` ON `sessions` (`expiresAt`);