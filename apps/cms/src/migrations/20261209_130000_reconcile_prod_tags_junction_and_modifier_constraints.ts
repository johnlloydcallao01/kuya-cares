import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Additive reconciliation of schema drift between this database and the local
  // collection definitions. Every statement is idempotent and guarded so it is
  // safe to run when some or all of the target objects already exist.
  //
  // Context: an interrupted dev schema push created `prod_tags_junction` but
  // stopped before its indexes/foreign keys, and several migrations were
  // applied to the database without matching local source files.
  await db.execute(sql`
    -- prod_tags_junction enum/table: create only when missing.
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_type WHERE typname = 'enum_prod_tags_junction_added_by_type'
      ) THEN
        CREATE TYPE "public"."enum_prod_tags_junction_added_by_type" AS ENUM('vendor', 'merchant', 'system');
      END IF;
    END $$;

    CREATE TABLE IF NOT EXISTS "prod_tags_junction" (
      "id" serial PRIMARY KEY NOT NULL,
      "product_id_id" integer NOT NULL,
      "tag_id_id" integer NOT NULL,
      "added_by_type" "public"."enum_prod_tags_junction_added_by_type" NOT NULL,
      "added_by_vendor_id_id" integer,
      "added_by_merchant_id_id" integer,
      "priority" numeric DEFAULT 0,
      "is_active" boolean DEFAULT true,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    -- Missing payload locked-document relation column.
    ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "prod_tags_junction_id" integer;

    -- delivery_fulfillment_outbox.order_id must remain nullable: orphaned rows
    -- are left behind when an order is deleted (FK is ON DELETE SET NULL).
    DO $$
    BEGIN
      IF to_regclass('public.delivery_fulfillment_outbox') IS NOT NULL THEN
        ALTER TABLE "delivery_fulfillment_outbox" ALTER COLUMN "order_id" DROP NOT NULL;
      END IF;
    END $$;

    -- Missing indexes.
    CREATE INDEX IF NOT EXISTS "isActive_idx" ON "business_zones" USING btree ("is_active");
    CREATE INDEX IF NOT EXISTS "isActive_1_idx" ON "drivers" USING btree ("is_active");
    CREATE INDEX IF NOT EXISTS "merchant_product_modifier_group_overrides_merchant_product_id_idx" ON "merchant_product_modifier_group_overrides" USING btree ("merchant_product_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_product_modifier_group_overrides_base_modifier_group_id_idx" ON "merchant_product_modifier_group_overrides" USING btree ("base_modifier_group_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_product_modifier_option_overrides_merchant_product_id_idx" ON "merchant_product_modifier_option_overrides" USING btree ("merchant_product_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_product_modifier_option_overrides_base_modifier_option_id_idx" ON "merchant_product_modifier_option_overrides" USING btree ("base_modifier_option_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_variation_modifier_group_overrides_merchant_product_id_idx" ON "merchant_variation_modifier_group_overrides" USING btree ("merchant_product_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_variation_modifier_group_overrides_base_modifier_group_id_idx" ON "merchant_variation_modifier_group_overrides" USING btree ("base_modifier_group_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_variation_modifier_group_overrides_variation_modifier_group_id_idx" ON "merchant_variation_modifier_group_overrides" USING btree ("variation_modifier_group_id_id");
    CREATE UNIQUE INDEX IF NOT EXISTS "merchant_product_id_variation_id_variation_modifier_group_id_idx" ON "merchant_variation_modifier_group_overrides" USING btree ("merchant_product_id_id", "variation_id_id", "variation_modifier_group_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_variation_modifier_option_overrides_merchant_product_id_idx" ON "merchant_variation_modifier_option_overrides" USING btree ("merchant_product_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_variation_modifier_option_overrides_base_modifier_option_id_idx" ON "merchant_variation_modifier_option_overrides" USING btree ("base_modifier_option_id_id");
    CREATE INDEX IF NOT EXISTS "merchant_variation_modifier_option_overrides_variation_modifier_option_id_idx" ON "merchant_variation_modifier_option_overrides" USING btree ("variation_modifier_option_id_id");
    CREATE UNIQUE INDEX IF NOT EXISTS "merchant_product_id_variation_id_variation_modifier_option_id_idx" ON "merchant_variation_modifier_option_overrides" USING btree ("merchant_product_id_id", "variation_id_id", "variation_modifier_option_id_id");
    CREATE INDEX IF NOT EXISTS "prod_tags_junction_product_id_idx" ON "prod_tags_junction" USING btree ("product_id_id");
    CREATE INDEX IF NOT EXISTS "prod_tags_junction_tag_id_idx" ON "prod_tags_junction" USING btree ("tag_id_id");
    CREATE INDEX IF NOT EXISTS "prod_tags_junction_added_by_vendor_id_idx" ON "prod_tags_junction" USING btree ("added_by_vendor_id_id");
    CREATE INDEX IF NOT EXISTS "prod_tags_junction_added_by_merchant_id_idx" ON "prod_tags_junction" USING btree ("added_by_merchant_id_id");
    CREATE INDEX IF NOT EXISTS "prod_tags_junction_updated_at_idx" ON "prod_tags_junction" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "prod_tags_junction_created_at_idx" ON "prod_tags_junction" USING btree ("created_at");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_variation_modifier_group_overrides_id_idx" ON "payload_locked_documents_rels" USING btree ("variation_modifier_group_overrides_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_variation_modifier_option_overrides_id_idx" ON "payload_locked_documents_rels" USING btree ("variation_modifier_option_overrides_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_merchant_product_modifier_group_overrides_id_idx" ON "payload_locked_documents_rels" USING btree ("merchant_product_modifier_group_overrides_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_merchant_product_modifier_option_overrides_id_idx" ON "payload_locked_documents_rels" USING btree ("merchant_product_modifier_option_overrides_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_merchant_variation_modifier_group_overrides_id_idx" ON "payload_locked_documents_rels" USING btree ("merchant_variation_modifier_group_overrides_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_merchant_variation_modifier_option_overrides_id_idx" ON "payload_locked_documents_rels" USING btree ("merchant_variation_modifier_option_overrides_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_prod_tags_junction_id_idx" ON "payload_locked_documents_rels" USING btree ("prod_tags_junction_id");

    -- Missing foreign keys (added only when the constraint does not exist).
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'user_notifications_notification_event_id_notification_events_id_fk' AND conrelid = 'public.user_notifications'::regclass
      ) THEN
        ALTER TABLE "user_notifications" ADD CONSTRAINT "user_notifications_notification_event_id_notification_events_id_fk" FOREIGN KEY ("notification_event_id") REFERENCES "notification_events" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'variation_modifier_options_variation_modifier_group_id_id_variation_modifier_groups_id_fk' AND conrelid = 'public.variation_modifier_options'::regclass
      ) THEN
        ALTER TABLE "variation_modifier_options" ADD CONSTRAINT "variation_modifier_options_variation_modifier_group_id_id_variation_modifier_groups_id_fk" FOREIGN KEY ("variation_modifier_group_id_id") REFERENCES "variation_modifier_groups" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'variation_modifier_group_overrides_variation_id_id_prod_variations_id_fk' AND conrelid = 'public.variation_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "variation_modifier_group_overrides" ADD CONSTRAINT "variation_modifier_group_overrides_variation_id_id_prod_variations_id_fk" FOREIGN KEY ("variation_id_id") REFERENCES "prod_variations" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'variation_modifier_group_overrides_base_modifier_group_id_id_modifier_groups_id_fk' AND conrelid = 'public.variation_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "variation_modifier_group_overrides" ADD CONSTRAINT "variation_modifier_group_overrides_base_modifier_group_id_id_modifier_groups_id_fk" FOREIGN KEY ("base_modifier_group_id_id") REFERENCES "modifier_groups" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'variation_modifier_option_overrides_variation_id_id_prod_variations_id_fk' AND conrelid = 'public.variation_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "variation_modifier_option_overrides" ADD CONSTRAINT "variation_modifier_option_overrides_variation_id_id_prod_variations_id_fk" FOREIGN KEY ("variation_id_id") REFERENCES "prod_variations" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'variation_modifier_option_overrides_base_modifier_option_id_id_modifier_options_id_fk' AND conrelid = 'public.variation_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "variation_modifier_option_overrides" ADD CONSTRAINT "variation_modifier_option_overrides_base_modifier_option_id_id_modifier_options_id_fk" FOREIGN KEY ("base_modifier_option_id_id") REFERENCES "modifier_options" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_product_modifier_group_overrides_merchant_product_id_id_merchant_products_id_fk' AND conrelid = 'public.merchant_product_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_product_modifier_group_overrides" ADD CONSTRAINT "merchant_product_modifier_group_overrides_merchant_product_id_id_merchant_products_id_fk" FOREIGN KEY ("merchant_product_id_id") REFERENCES "merchant_products" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_product_modifier_group_overrides_base_modifier_group_id_id_modifier_groups_id_fk' AND conrelid = 'public.merchant_product_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_product_modifier_group_overrides" ADD CONSTRAINT "merchant_product_modifier_group_overrides_base_modifier_group_id_id_modifier_groups_id_fk" FOREIGN KEY ("base_modifier_group_id_id") REFERENCES "modifier_groups" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_product_modifier_option_overrides_merchant_product_id_id_merchant_products_id_fk' AND conrelid = 'public.merchant_product_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_product_modifier_option_overrides" ADD CONSTRAINT "merchant_product_modifier_option_overrides_merchant_product_id_id_merchant_products_id_fk" FOREIGN KEY ("merchant_product_id_id") REFERENCES "merchant_products" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_product_modifier_option_overrides_base_modifier_option_id_id_modifier_options_id_fk' AND conrelid = 'public.merchant_product_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_product_modifier_option_overrides" ADD CONSTRAINT "merchant_product_modifier_option_overrides_base_modifier_option_id_id_modifier_options_id_fk" FOREIGN KEY ("base_modifier_option_id_id") REFERENCES "modifier_options" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_group_overrides_merchant_product_id_id_merchant_products_id_fk' AND conrelid = 'public.merchant_variation_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_group_overrides" ADD CONSTRAINT "merchant_variation_modifier_group_overrides_merchant_product_id_id_merchant_products_id_fk" FOREIGN KEY ("merchant_product_id_id") REFERENCES "merchant_products" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_group_overrides_variation_id_id_prod_variations_id_fk' AND conrelid = 'public.merchant_variation_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_group_overrides" ADD CONSTRAINT "merchant_variation_modifier_group_overrides_variation_id_id_prod_variations_id_fk" FOREIGN KEY ("variation_id_id") REFERENCES "prod_variations" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_group_overrides_base_modifier_group_id_id_modifier_groups_id_fk' AND conrelid = 'public.merchant_variation_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_group_overrides" ADD CONSTRAINT "merchant_variation_modifier_group_overrides_base_modifier_group_id_id_modifier_groups_id_fk" FOREIGN KEY ("base_modifier_group_id_id") REFERENCES "modifier_groups" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_group_overrides_variation_modifier_group_id_id_variation_modifier_groups_id_fk' AND conrelid = 'public.merchant_variation_modifier_group_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_group_overrides" ADD CONSTRAINT "merchant_variation_modifier_group_overrides_variation_modifier_group_id_id_variation_modifier_groups_id_fk" FOREIGN KEY ("variation_modifier_group_id_id") REFERENCES "variation_modifier_groups" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_option_overrides_merchant_product_id_id_merchant_products_id_fk' AND conrelid = 'public.merchant_variation_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_option_overrides" ADD CONSTRAINT "merchant_variation_modifier_option_overrides_merchant_product_id_id_merchant_products_id_fk" FOREIGN KEY ("merchant_product_id_id") REFERENCES "merchant_products" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_option_overrides_variation_id_id_prod_variations_id_fk' AND conrelid = 'public.merchant_variation_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_option_overrides" ADD CONSTRAINT "merchant_variation_modifier_option_overrides_variation_id_id_prod_variations_id_fk" FOREIGN KEY ("variation_id_id") REFERENCES "prod_variations" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_option_overrides_base_modifier_option_id_id_modifier_options_id_fk' AND conrelid = 'public.merchant_variation_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_option_overrides" ADD CONSTRAINT "merchant_variation_modifier_option_overrides_base_modifier_option_id_id_modifier_options_id_fk" FOREIGN KEY ("base_modifier_option_id_id") REFERENCES "modifier_options" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'merchant_variation_modifier_option_overrides_variation_modifier_option_id_id_variation_modifier_options_id_fk' AND conrelid = 'public.merchant_variation_modifier_option_overrides'::regclass
      ) THEN
        ALTER TABLE "merchant_variation_modifier_option_overrides" ADD CONSTRAINT "merchant_variation_modifier_option_overrides_variation_modifier_option_id_id_variation_modifier_options_id_fk" FOREIGN KEY ("variation_modifier_option_id_id") REFERENCES "variation_modifier_options" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'prod_tags_junction_product_id_id_products_id_fk' AND conrelid = 'public.prod_tags_junction'::regclass
      ) THEN
        ALTER TABLE "prod_tags_junction" ADD CONSTRAINT "prod_tags_junction_product_id_id_products_id_fk" FOREIGN KEY ("product_id_id") REFERENCES "products" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'prod_tags_junction_tag_id_id_prod_tags_id_fk' AND conrelid = 'public.prod_tags_junction'::regclass
      ) THEN
        ALTER TABLE "prod_tags_junction" ADD CONSTRAINT "prod_tags_junction_tag_id_id_prod_tags_id_fk" FOREIGN KEY ("tag_id_id") REFERENCES "prod_tags" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'prod_tags_junction_added_by_vendor_id_id_vendors_id_fk' AND conrelid = 'public.prod_tags_junction'::regclass
      ) THEN
        ALTER TABLE "prod_tags_junction" ADD CONSTRAINT "prod_tags_junction_added_by_vendor_id_id_vendors_id_fk" FOREIGN KEY ("added_by_vendor_id_id") REFERENCES "vendors" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'prod_tags_junction_added_by_merchant_id_id_merchants_id_fk' AND conrelid = 'public.prod_tags_junction'::regclass
      ) THEN
        ALTER TABLE "prod_tags_junction" ADD CONSTRAINT "prod_tags_junction_added_by_merchant_id_id_merchants_id_fk" FOREIGN KEY ("added_by_merchant_id_id") REFERENCES "merchants" ("id") ON DELETE SET NULL ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_variation_modifier_group_overrides_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_variation_modifier_group_overrides_fk" FOREIGN KEY ("variation_modifier_group_overrides_id") REFERENCES "variation_modifier_group_overrides" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_variation_modifier_option_overrides_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_variation_modifier_option_overrides_fk" FOREIGN KEY ("variation_modifier_option_overrides_id") REFERENCES "variation_modifier_option_overrides" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_merchant_product_modifier_group_overrides_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_merchant_product_modifier_group_overrides_fk" FOREIGN KEY ("merchant_product_modifier_group_overrides_id") REFERENCES "merchant_product_modifier_group_overrides" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_merchant_product_modifier_option_overrides_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_merchant_product_modifier_option_overrides_fk" FOREIGN KEY ("merchant_product_modifier_option_overrides_id") REFERENCES "merchant_product_modifier_option_overrides" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_merchant_variation_modifier_group_overrides_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_merchant_variation_modifier_group_overrides_fk" FOREIGN KEY ("merchant_variation_modifier_group_overrides_id") REFERENCES "merchant_variation_modifier_group_overrides" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_merchant_variation_modifier_option_overrides_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_merchant_variation_modifier_option_overrides_fk" FOREIGN KEY ("merchant_variation_modifier_option_overrides_id") REFERENCES "merchant_variation_modifier_option_overrides" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;

    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payload_locked_documents_rels_prod_tags_junction_fk' AND conrelid = 'public.payload_locked_documents_rels'::regclass
      ) THEN
        ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_prod_tags_junction_fk" FOREIGN KEY ("prod_tags_junction_id") REFERENCES "prod_tags_junction" ("id") ON DELETE CASCADE ON UPDATE NO ACTION;
      END IF;
    END $$;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Intentionally not reversible. This migration only adds/repairs objects that
  // the application requires; removing them (or re-adding NOT NULL to
  // delivery_fulfillment_outbox.order_id) would break the schema and risk data.
  void db
}
