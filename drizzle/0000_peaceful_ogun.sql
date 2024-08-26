CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_comments" (
	"id" varchar PRIMARY KEY NOT NULL,
	"content" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"author_id" varchar NOT NULL,
	"post_id" varchar NOT NULL,
	CONSTRAINT "gattoncs-club-dev_comments_id_unique" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_courses" (
	"id" varchar PRIMARY KEY NOT NULL,
	"title" varchar NOT NULL,
	"description" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"skills" varchar[] NOT NULL,
	CONSTRAINT "gattoncs-club-dev_courses_id_unique" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_lessons" (
	"id" varchar PRIMARY KEY NOT NULL,
	"title" varchar NOT NULL,
	"description" varchar NOT NULL,
	"content" varchar,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"youtube_id" varchar NOT NULL,
	"course_id" varchar NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	CONSTRAINT "gattoncs-club-dev_lessons_id_unique" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_postHearts" (
	"id" serial PRIMARY KEY NOT NULL,
	"post_id" varchar NOT NULL,
	"user_id" varchar NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_posts" (
	"id" varchar PRIMARY KEY NOT NULL,
	"content" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"author_id" varchar NOT NULL,
	CONSTRAINT "gattoncs-club-dev_posts_id_unique" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_sessions" (
	"id" serial PRIMARY KEY NOT NULL,
	"token" varchar NOT NULL,
	"user_id" varchar NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "gattoncs-club-dev_sessions_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_users" (
	"id" varchar PRIMARY KEY NOT NULL,
	"email" varchar NOT NULL,
	"username" varchar NOT NULL,
	"password_hash" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"scopes" varchar[],
	CONSTRAINT "gattoncs-club-dev_users_id_unique" UNIQUE("id"),
	CONSTRAINT "gattoncs-club-dev_users_email_unique" UNIQUE("email"),
	CONSTRAINT "gattoncs-club-dev_users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "gattoncs-club-dev_challenges" (
	"id" serial PRIMARY KEY NOT NULL,
	"token" varchar NOT NULL,
	"answer" varchar NOT NULL,
	"userdata" json NOT NULL
);
