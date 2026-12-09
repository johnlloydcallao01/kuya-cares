import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // delivery_fulfillment_outbox.order_id must be nullable. The foreign key to
  // orders uses ON DELETE SET NULL, so orphaned outbox rows legitimately keep a
  // null order_id. Forcing NOT NULL here caused the dev schema push to fail with
  // 'column "order_id" of relation "delivery_fulfillment_outbox" contains null values'.
  await db.execute(sql`
    DO $$
    BEGIN
      IF to_regclass('public.delivery_fulfillment_outbox') IS NOT NULL THEN
        ALTER TABLE "delivery_fulfillment_outbox" ALTER COLUMN "order_id" DROP NOT NULL;
      END IF;
    END $$;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Intentionally not reversible. Re-adding NOT NULL would fail while orphaned
  // outbox rows (order_id IS NULL) exist, so the column must stay nullable.
  void db
}
