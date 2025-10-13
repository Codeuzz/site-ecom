ALTER TABLE "orders" ALTER COLUMN "guest_key" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "guest_key" DROP NOT NULL;