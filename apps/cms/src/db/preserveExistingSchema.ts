import type { PostgresAdapterArgs } from '@payloadcms/db-postgres'

type RawTables = Parameters<NonNullable<PostgresAdapterArgs['beforeSchemaInit']>[number]>[0]['adapter']['rawTables']
type RawTable = RawTables[string]
type RawColumnOptions = {
  default?: boolean | string
  notNull?: boolean
  primaryKey?: boolean
}

const column = (
  type: 'boolean' | 'integer' | 'jsonb' | 'numeric' | 'serial' | 'varchar',
  name: string,
  options: RawColumnOptions = {},
) => ({ type, name, ...options })

const timestamp = (
  name: string,
  options: { defaultNow?: boolean; notNull?: boolean } = {},
) => ({
  type: 'timestamp' as const,
  name,
  mode: 'string' as const,
  precision: 3 as const,
  withTimezone: true,
  ...options,
})

const enumColumn = (
  name: string,
  enumName: string,
  options: string[],
  columnOptions: RawColumnOptions = {},
) => ({ type: 'enum' as const, name, enumName, options, ...columnOptions })

const id = () => column('serial', 'id', { primaryKey: true })
const timestamps = () => ({
  updatedAt: timestamp('updated_at', { defaultNow: true, notNull: true }),
  createdAt: timestamp('created_at', { defaultNow: true, notNull: true }),
})

const preservedRawTables: RawTables = {
  customer_wallets: {
    name: 'customer_wallets',
    columns: {
      id: id(),
      customerId: column('integer', 'customer_id', { notNull: true }),
      balanceMinor: column('numeric', 'balance_minor', { default: '0', notNull: true }),
      currency: column('varchar', 'currency', { default: 'PHP', notNull: true }),
      ...timestamps(),
    },
    foreignKeys: {
      customerIdFk: {
        name: 'customer_wallets_customer_id_customers_id_fk',
        columns: ['customerId'],
        foreignColumns: [{ table: 'customers', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      createdAtIdx: { name: 'customer_wallets_created_at_idx', on: 'createdAt' },
      customerIdx: {
        name: 'customer_wallets_customer_idx',
        on: 'customerId',
        unique: true,
      },
      updatedAtIdx: { name: 'customer_wallets_updated_at_idx', on: 'updatedAt' },
    },
  },
  wallet_ledger_entries: {
    name: 'wallet_ledger_entries',
    columns: {
      id: id(),
      walletId: column('integer', 'wallet_id', { notNull: true }),
      entryType: enumColumn(
        'entry_type',
        'enum_wallet_ledger_entries_entry_type',
        ['topup', 'order_payment', 'refund', 'adjustment'],
        { notNull: true },
      ),
      amountMinor: column('numeric', 'amount_minor', { notNull: true }),
      currency: column('varchar', 'currency', { default: 'PHP', notNull: true }),
      sourceType: enumColumn(
        'source_type',
        'enum_wallet_ledger_entries_source_type',
        ['wallet_topup', 'order', 'refund', 'admin_adjustment'],
        { notNull: true },
      ),
      sourceId: column('varchar', 'source_id', { notNull: true }),
      description: column('varchar', 'description'),
      ...timestamps(),
    },
    foreignKeys: {
      walletIdFk: {
        name: 'wallet_ledger_entries_wallet_id_customer_wallets_id_fk',
        columns: ['walletId'],
        foreignColumns: [{ table: 'customer_wallets', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      sourceTypeSourceIdIdx: {
        name: 'source_type_source_id_idx',
        on: ['sourceType', 'sourceId'],
        unique: true,
      },
      walletCreatedAtIdx: {
        name: 'wallet_createdAt_idx',
        on: ['walletId', 'createdAt'],
      },
      createdAtIdx: { name: 'wallet_ledger_entries_created_at_idx', on: 'createdAt' },
      updatedAtIdx: { name: 'wallet_ledger_entries_updated_at_idx', on: 'updatedAt' },
      walletIdx: { name: 'wallet_ledger_entries_wallet_idx', on: 'walletId' },
    },
  },
  payload_jobs_stats: {
    name: 'payload_jobs_stats',
    columns: {
      id: id(),
      stats: column('jsonb', 'stats'),
      updatedAt: timestamp('updated_at'),
      createdAt: timestamp('created_at'),
    },
  },
  delivery_location_history: {
    name: 'delivery_location_history',
    columns: {
      id: id(),
      orderId: column('integer', 'order_id', { notNull: true }),
      driverId: column('varchar', 'driver_id', { notNull: true }),
      latitude: column('numeric', 'latitude', { notNull: true }),
      longitude: column('numeric', 'longitude', { notNull: true }),
      providerUpdatedAt: column('varchar', 'provider_updated_at'),
      observedAt: timestamp('observed_at', { notNull: true }),
      dedupeKey: column('varchar', 'dedupe_key', { notNull: true }),
      ...timestamps(),
    },
    foreignKeys: {
      orderIdFk: {
        name: 'delivery_location_history_order_id_orders_id_fk',
        columns: ['orderId'],
        foreignColumns: [{ table: 'orders', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      createdAtIdx: { name: 'delivery_location_history_created_at_idx', on: 'createdAt' },
      dedupeKeyIdx: {
        name: 'delivery_location_history_dedupe_key_idx',
        on: 'dedupeKey',
        unique: true,
      },
      orderIdx: { name: 'delivery_location_history_order_idx', on: 'orderId' },
      updatedAtIdx: { name: 'delivery_location_history_updated_at_idx', on: 'updatedAt' },
      orderDriverObservedAtIdx: {
        name: 'order_driver_id_observed_at_idx',
        on: ['orderId', 'driverId', 'observedAt'],
      },
    },
  },
  delivery_fulfillment_outbox: {
    name: 'delivery_fulfillment_outbox',
    columns: {
      id: id(),
      // Nullable: orphaned outbox rows may exist after an order is deleted
      // (FK uses ON DELETE SET NULL). Keeping this nullable prevents dev
      // schema-push from failing with "contains null values".
      orderId: column('integer', 'order_id'),
      status: enumColumn(
        'status',
        'enum_delivery_fulfillment_outbox_status',
        [
          'pending',
          'submitting',
          'booked',
          'retryable',
          'unknown',
          'reconciliation_required',
          'failed',
        ],
        { default: 'pending', notNull: true },
      ),
      attemptCount: column('numeric', 'attempt_count', { default: '0', notNull: true }),
      nextAttemptAt: timestamp('next_attempt_at'),
      leaseExpiresAt: timestamp('lease_expires_at'),
      lastAttemptAt: timestamp('last_attempt_at'),
      lalamoveOrderId: column('varchar', 'lalamove_order_id'),
      lastRequestId: column('varchar', 'last_request_id'),
      lastError: column('varchar', 'last_error'),
      manualInterventionRequired: column('boolean', 'manual_intervention_required', {
        default: false,
      }),
      manualAlertedAt: timestamp('manual_alerted_at'),
      reconciliationNote: column('varchar', 'reconciliation_note'),
      ...timestamps(),
      riderRemarks: column('varchar', 'rider_remarks'),
      submissionStartedAt: timestamp('submission_started_at'),
    },
    foreignKeys: {
      orderIdFk: {
        name: 'delivery_fulfillment_outbox_order_id_orders_id_fk',
        columns: ['orderId'],
        foreignColumns: [{ table: 'orders', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      createdAtIdx: { name: 'delivery_fulfillment_outbox_created_at_idx', on: 'createdAt' },
      orderIdx: {
        name: 'delivery_fulfillment_outbox_order_idx',
        on: 'orderId',
        unique: true,
      },
      updatedAtIdx: { name: 'delivery_fulfillment_outbox_updated_at_idx', on: 'updatedAt' },
      lalamoveOrderIdIdx: { name: 'lalamove_order_id_idx', on: 'lalamoveOrderId' },
      manualAlertedAtIdx: { name: 'manual_alerted_at_idx', on: 'manualAlertedAt' },
      statusLeaseExpiresAtIdx: {
        name: 'status_lease_expires_at_idx',
        on: ['status', 'leaseExpiresAt'],
      },
      statusManualInterventionIdx: {
        name: 'status_manual_intervention_required_idx',
        on: ['status', 'manualInterventionRequired'],
      },
      statusNextAttemptAtIdx: {
        name: 'status_next_attempt_at_idx',
        on: ['status', 'nextAttemptAt'],
      },
    },
  },
  refunds: {
    name: 'refunds',
    columns: {
      id: id(),
      orderId: column('integer', 'order_id', { notNull: true }),
      transactionId: column('integer', 'transaction_id', { notNull: true }),
      provider: enumColumn('provider', 'enum_refunds_provider', ['paymongo', 'wallet', 'manual'], {
        notNull: true,
      }),
      paymentMethod: column('varchar', 'payment_method', { notNull: true }),
      amountMinor: column('numeric', 'amount_minor', { notNull: true }),
      currency: column('varchar', 'currency', { default: 'PHP', notNull: true }),
      reasonCode: enumColumn('reason_code', 'enum_refunds_reason_code', ['cancelled_order'], {
        notNull: true,
      }),
      reasonNote: column('varchar', 'reason_note'),
      status: enumColumn(
        'status',
        'enum_refunds_status',
        ['processing', 'unknown', 'succeeded', 'failed'],
        { notNull: true },
      ),
      idempotencyKey: column('varchar', 'idempotency_key', { notNull: true }),
      providerPaymentId: column('varchar', 'provider_payment_id'),
      providerRefundId: column('varchar', 'provider_refund_id'),
      providerStatus: column('varchar', 'provider_status'),
      attemptCount: column('numeric', 'attempt_count', { default: '0', notNull: true }),
      lastAttemptAt: timestamp('last_attempt_at'),
      completedAt: timestamp('completed_at'),
      lastErrorCode: column('varchar', 'last_error_code'),
      lastError: column('varchar', 'last_error'),
      initiatedById: column('integer', 'initiated_by_id', { notNull: true }),
      ...timestamps(),
      settlementMethod: column('varchar', 'settlement_method'),
      settlementReference: column('varchar', 'settlement_reference'),
      completedById: column('integer', 'completed_by_id'),
    },
    foreignKeys: {
      completedByFk: {
        name: 'refunds_completed_by_id_users_id_fk',
        columns: ['completedById'],
        foreignColumns: [{ table: 'users', name: 'id' }],
        onDelete: 'set null',
      },
      initiatedByFk: {
        name: 'refunds_initiated_by_id_users_id_fk',
        columns: ['initiatedById'],
        foreignColumns: [{ table: 'users', name: 'id' }],
        onDelete: 'set null',
      },
      orderIdFk: {
        name: 'refunds_order_id_orders_id_fk',
        columns: ['orderId'],
        foreignColumns: [{ table: 'orders', name: 'id' }],
        onDelete: 'set null',
      },
      transactionIdFk: {
        name: 'refunds_transaction_id_transactions_id_fk',
        columns: ['transactionId'],
        foreignColumns: [{ table: 'transactions', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      orderCreatedAtIdx: { name: 'order_createdAt_idx', on: ['orderId', 'createdAt'] },
      completedByIdx: { name: 'refunds_completed_by_idx', on: 'completedById' },
      createdAtIdx: { name: 'refunds_created_at_idx', on: 'createdAt' },
      idempotencyKeyIdx: {
        name: 'refunds_idempotency_key_idx',
        on: 'idempotencyKey',
        unique: true,
      },
      initiatedByIdx: { name: 'refunds_initiated_by_idx', on: 'initiatedById' },
      orderIdx: { name: 'refunds_order_idx', on: 'orderId' },
      providerRefundIdIdx: {
        name: 'refunds_provider_refund_id_idx',
        on: 'providerRefundId',
        unique: true,
      },
      transactionIdx: { name: 'refunds_transaction_idx', on: 'transactionId' },
      updatedAtIdx: { name: 'refunds_updated_at_idx', on: 'updatedAt' },
      statusCreatedAtIdx: { name: 'status_createdAt_idx', on: ['status', 'createdAt'] },
      transactionStatusIdx: {
        name: 'transaction_status_idx',
        on: ['transactionId', 'status'],
      },
    },
  },
  app_ratings: {
    name: 'app_ratings',
    columns: {
      id: id(),
      orderId: column('integer', 'order_id', { notNull: true }),
      customerId: column('integer', 'customer_id', { notNull: true }),
      rating: column('numeric', 'rating', { notNull: true }),
      comment: column('varchar', 'comment'),
      ...timestamps(),
    },
    foreignKeys: {
      customerIdFk: {
        name: 'app_ratings_customer_id_customers_id_fk',
        columns: ['customerId'],
        foreignColumns: [{ table: 'customers', name: 'id' }],
        onDelete: 'set null',
      },
      orderIdFk: {
        name: 'app_ratings_order_id_orders_id_fk',
        columns: ['orderId'],
        foreignColumns: [{ table: 'orders', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      createdAtIdx: { name: 'app_ratings_created_at_idx', on: 'createdAt' },
      customerIdx: { name: 'app_ratings_customer_idx', on: 'customerId', unique: true },
      orderIdx: { name: 'app_ratings_order_idx', on: 'orderId' },
      updatedAtIdx: { name: 'app_ratings_updated_at_idx', on: 'updatedAt' },
      ratingCreatedAtIdx: { name: 'rating_createdAt_idx', on: ['rating', 'createdAt'] },
    },
  },
  wallet_topups: {
    name: 'wallet_topups',
    columns: {
      id: id(),
      customerId: column('integer', 'customer_id', { notNull: true }),
      walletId: column('integer', 'wallet_id', { notNull: true }),
      amountMinor: column('numeric', 'amount_minor', { notNull: true }),
      currency: column('varchar', 'currency', { default: 'PHP', notNull: true }),
      status: enumColumn(
        'status',
        'enum_wallet_topups_status',
        ['pending', 'paid', 'failed'],
        { default: 'pending', notNull: true },
      ),
      idempotencyKey: column('varchar', 'idempotency_key', { notNull: true }),
      paymentIntentId: column('varchar', 'payment_intent_id'),
      paymentId: column('varchar', 'payment_id'),
      paymentMethod: column('varchar', 'payment_method'),
      paidAt: timestamp('paid_at'),
      ...timestamps(),
    },
    foreignKeys: {
      customerIdFk: {
        name: 'wallet_topups_customer_id_customers_id_fk',
        columns: ['customerId'],
        foreignColumns: [{ table: 'customers', name: 'id' }],
        onDelete: 'set null',
      },
      walletIdFk: {
        name: 'wallet_topups_wallet_id_customer_wallets_id_fk',
        columns: ['walletId'],
        foreignColumns: [{ table: 'customer_wallets', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      customerCreatedAtIdx: { name: 'customer_createdAt_idx', on: ['customerId', 'createdAt'] },
      statusCreatedAtIdx: { name: 'status_createdAt_1_idx', on: ['status', 'createdAt'] },
      createdAtIdx: { name: 'wallet_topups_created_at_idx', on: 'createdAt' },
      customerIdx: { name: 'wallet_topups_customer_idx', on: 'customerId' },
      idempotencyKeyIdx: {
        name: 'wallet_topups_idempotency_key_idx',
        on: 'idempotencyKey',
        unique: true,
      },
      paymentIntentIdIdx: {
        name: 'wallet_topups_payment_intent_id_idx',
        on: 'paymentIntentId',
        unique: true,
      },
      updatedAtIdx: { name: 'wallet_topups_updated_at_idx', on: 'updatedAt' },
      walletIdx: { name: 'wallet_topups_wallet_idx', on: 'walletId' },
    },
  },
  delivery_fulfillment_attempts: {
    name: 'delivery_fulfillment_attempts',
    columns: {
      id: id(),
      outboxId: column('integer', 'outbox_id', { notNull: true }),
      attemptNumber: column('numeric', 'attempt_number', { notNull: true }),
      status: enumColumn(
        'status',
        'enum_delivery_fulfillment_attempts_status',
        ['started', 'booked', 'retryable', 'unknown', 'failed'],
        { default: 'started', notNull: true },
      ),
      requestId: column('varchar', 'request_id', { notNull: true }),
      lalamoveOrderId: column('varchar', 'lalamove_order_id'),
      httpStatus: column('numeric', 'http_status'),
      error: column('varchar', 'error'),
      startedAt: timestamp('started_at', { notNull: true }),
      completedAt: timestamp('completed_at'),
      ...timestamps(),
    },
    foreignKeys: {
      outboxIdFk: {
        name: 'delivery_fulfillment_attempts_outbox_id_delivery_fulfillment_ou',
        columns: ['outboxId'],
        foreignColumns: [{ table: 'delivery_fulfillment_outbox', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      createdAtIdx: { name: 'delivery_fulfillment_attempts_created_at_idx', on: 'createdAt' },
      outboxIdx: { name: 'delivery_fulfillment_attempts_outbox_idx', on: 'outboxId' },
      updatedAtIdx: { name: 'delivery_fulfillment_attempts_updated_at_idx', on: 'updatedAt' },
      outboxAttemptNumberIdx: {
        name: 'outbox_attempt_number_idx',
        on: ['outboxId', 'attemptNumber'],
      },
      requestIdIdx: { name: 'request_id_idx', on: 'requestId', unique: true },
    },
  },
  payload_jobs: {
    name: 'payload_jobs',
    columns: {
      id: id(),
      input: column('jsonb', 'input'),
      completedAt: timestamp('completed_at'),
      totalTried: column('numeric', 'total_tried', { default: '0' }),
      hasError: column('boolean', 'has_error', { default: false }),
      error: column('jsonb', 'error'),
      taskSlug: enumColumn('task_slug', 'enum_payload_jobs_task_slug', [
        'inline',
        'delivery-fulfillment',
        'notification-fanout',
      ]),
      queue: column('varchar', 'queue', { default: 'default' }),
      waitUntil: timestamp('wait_until'),
      processing: column('boolean', 'processing', { default: false }),
      meta: column('jsonb', 'meta'),
      ...timestamps(),
    },
    indexes: {
      completedAtIdx: { name: 'payload_jobs_completed_at_idx', on: 'completedAt' },
      createdAtIdx: { name: 'payload_jobs_created_at_idx', on: 'createdAt' },
      hasErrorIdx: { name: 'payload_jobs_has_error_idx', on: 'hasError' },
      processingIdx: { name: 'payload_jobs_processing_idx', on: 'processing' },
      queueIdx: { name: 'payload_jobs_queue_idx', on: 'queue' },
      taskSlugIdx: { name: 'payload_jobs_task_slug_idx', on: 'taskSlug' },
      totalTriedIdx: { name: 'payload_jobs_total_tried_idx', on: 'totalTried' },
      updatedAtIdx: { name: 'payload_jobs_updated_at_idx', on: 'updatedAt' },
      waitUntilIdx: { name: 'payload_jobs_wait_until_idx', on: 'waitUntil' },
    },
  },
  app_rating_history: {
    name: 'app_rating_history',
    columns: {
      id: id(),
      originalRatingId: column('numeric', 'original_rating_id', { notNull: true }),
      orderId: column('integer', 'order_id', { notNull: true }),
      customerId: column('integer', 'customer_id', { notNull: true }),
      rating: column('numeric', 'rating', { notNull: true }),
      comment: column('varchar', 'comment'),
      originalCreatedAt: timestamp('original_created_at', { notNull: true }),
      originalUpdatedAt: timestamp('original_updated_at', { notNull: true }),
      ...timestamps(),
    },
    foreignKeys: {
      customerIdFk: {
        name: 'app_rating_history_customer_id_customers_id_fk',
        columns: ['customerId'],
        foreignColumns: [{ table: 'customers', name: 'id' }],
        onDelete: 'set null',
      },
      orderIdFk: {
        name: 'app_rating_history_order_id_orders_id_fk',
        columns: ['orderId'],
        foreignColumns: [{ table: 'orders', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      createdAtIdx: { name: 'app_rating_history_created_at_idx', on: 'createdAt' },
      customerIdx: { name: 'app_rating_history_customer_idx', on: 'customerId' },
      orderIdx: { name: 'app_rating_history_order_idx', on: 'orderId' },
      originalRatingIdIdx: {
        name: 'app_rating_history_original_rating_id_idx',
        on: 'originalRatingId',
        unique: true,
      },
      updatedAtIdx: { name: 'app_rating_history_updated_at_idx', on: 'updatedAt' },
      customerOriginalCreatedAtIdx: {
        name: 'customer_original_created_at_idx',
        on: ['customerId', 'originalCreatedAt'],
      },
    },
  },
}

const preservedColumns: Record<string, RawTable> = {
  delivery_bookings: {
    name: 'delivery_bookings',
    columns: {
      lastReconciledAt: timestamp('last_reconciled_at'),
      lastReconciliationError: column('varchar', 'last_reconciliation_error'),
      riderRemarks: column('varchar', 'rider_remarks'),
    },
    indexes: {
      statusLastReconciledAtIdx: {
        name: 'status_last_reconciled_at_idx',
        on: ['status', 'lastReconciledAt'],
      },
    },
  },
  products: {
    name: 'products',
    columns: {
      approvalStatus: enumColumn(
        'approval_status',
        'enum_products_approval_status',
        ['pending', 'approved', 'disapproved'],
        { default: 'approved', notNull: true },
      ),
    },
  },
  merchants: {
    name: 'merchants',
    columns: {
      vacationMode: column('boolean', 'vacation_mode', { default: false }),
      vacationModeEndsAt: timestamp('vacation_mode_ends_at'),
    },
    indexes: {
      vacationModeEndsAtIdx: {
        name: 'vacationMode_vacationModeEndsAt_idx',
        on: ['vacationMode', 'vacationModeEndsAt'],
      },
    },
  },
  order_items: {
    name: 'order_items',
    columns: {
      checkoutCartItemId: column('varchar', 'checkout_cart_item_id'),
    },
  },
  cart_items: {
    name: 'cart_items',
    columns: {
      groupedProductId: column('integer', 'grouped_product_id'),
      groupedProductName: column('varchar', 'grouped_product_name'),
    },
    foreignKeys: {
      groupedProductIdFk: {
        name: 'cart_items_grouped_product_id_products_id_fk',
        columns: ['groupedProductId'],
        foreignColumns: [{ table: 'products', name: 'id' }],
        onDelete: 'set null',
      },
    },
    indexes: {
      groupedProductIdx: {
        name: 'cart_items_grouped_product_idx',
        on: 'groupedProductId',
      },
    },
  },
  transactions: {
    name: 'transactions',
    columns: {
      paymentId: column('varchar', 'payment_id'),
      refundId: column('varchar', 'refund_id'),
      transactionType: column('varchar', 'transaction_type', { default: 'order' }),
      priorityFeeTotal: column('numeric', 'priority_fee_total'),
      priorityFeeFulfillmentStatus: column('varchar', 'priority_fee_fulfillment_status', {
        default: 'not_applicable',
      }),
      paymongoReconcileAttemptCount: column('numeric', 'paymongo_reconcile_attempt_count', {
        default: '0',
      }),
      paymongoReconcileNextCheckAt: timestamp('paymongo_reconcile_next_check_at'),
      paymongoReconcileLastCheckedAt: timestamp('paymongo_reconcile_last_checked_at'),
      paymongoReconcileLastStatus: column('varchar', 'paymongo_reconcile_last_status'),
      paymongoReconcileLastError: column('varchar', 'paymongo_reconcile_last_error'),
      paymongoReconcileAlertedAt: timestamp('paymongo_reconcile_alerted_at'),
      paymongoReconcileStopped: column('boolean', 'paymongo_reconcile_stopped', {
        default: false,
      }),
    },
    indexes: {
      statusPaymongoReconcileNextCheckAtIdx: {
        name: 'status_paymongo_reconcile_next_check_at_idx',
        on: ['status', 'paymongoReconcileNextCheckAt'],
      },
    },
  },
  notification_events: {
    name: 'notification_events',
    columns: {
      idempotencyKey: column('varchar', 'idempotency_key'),
    },
  },
  products_rels: {
    name: 'products_rels',
    columns: {
      'prod-tagsID': column('integer', 'prod_tags_id'),
    },
    foreignKeys: {
      prodTagsFk: {
        name: 'products_rels_prod_tags_fk',
        columns: ['prod-tagsID'],
        foreignColumns: [{ table: 'prod_tags', name: 'id' }],
        onDelete: 'cascade',
      },
    },
    indexes: {
      prodTagsIdIdx: { name: 'products_rels_prod_tags_id_idx', on: 'prod-tagsID' },
    },
  },
  payload_locked_documents_rels: {
    name: 'payload_locked_documents_rels',
    columns: {
      'delivery-fulfillment-outboxID': column(
        'integer',
        'delivery_fulfillment_outbox_id',
      ),
      'delivery-fulfillment-attemptsID': column(
        'integer',
        'delivery_fulfillment_attempts_id',
      ),
      'payload-jobsID': column('integer', 'payload_jobs_id'),
      'app-ratingsID': column('integer', 'app_ratings_id'),
      'app-rating-historyID': column('integer', 'app_rating_history_id'),
      'delivery-location-historyID': column('integer', 'delivery_location_history_id'),
      'customer-walletsID': column('integer', 'customer_wallets_id'),
      'wallet-topupsID': column('integer', 'wallet_topups_id'),
      'wallet-ledger-entriesID': column('integer', 'wallet_ledger_entries_id'),
      refundsID: column('integer', 'refunds_id'),
    },
    foreignKeys: {
      deliveryFulfillmentOutboxFk: {
        name: 'payload_locked_documents_rels_delivery_fulfillment_outbox_fk',
        columns: ['delivery-fulfillment-outboxID'],
        foreignColumns: [{ table: 'delivery_fulfillment_outbox', name: 'id' }],
        onDelete: 'cascade',
      },
      deliveryFulfillmentAttemptsFk: {
        name: 'payload_locked_documents_rels_delivery_fulfillment_attempts_fk',
        columns: ['delivery-fulfillment-attemptsID'],
        foreignColumns: [{ table: 'delivery_fulfillment_attempts', name: 'id' }],
        onDelete: 'cascade',
      },
      payloadJobsFk: {
        name: 'payload_locked_documents_rels_payload_jobs_fk',
        columns: ['payload-jobsID'],
        foreignColumns: [{ table: 'payload_jobs', name: 'id' }],
        onDelete: 'cascade',
      },
      appRatingsFk: {
        name: 'payload_locked_documents_rels_app_ratings_fk',
        columns: ['app-ratingsID'],
        foreignColumns: [{ table: 'app_ratings', name: 'id' }],
        onDelete: 'cascade',
      },
      appRatingHistoryFk: {
        name: 'payload_locked_documents_rels_app_rating_history_fk',
        columns: ['app-rating-historyID'],
        foreignColumns: [{ table: 'app_rating_history', name: 'id' }],
        onDelete: 'cascade',
      },
      deliveryLocationHistoryFk: {
        name: 'payload_locked_documents_rels_delivery_location_history_fk',
        columns: ['delivery-location-historyID'],
        foreignColumns: [{ table: 'delivery_location_history', name: 'id' }],
        onDelete: 'cascade',
      },
      customerWalletsFk: {
        name: 'payload_locked_documents_rels_customer_wallets_fk',
        columns: ['customer-walletsID'],
        foreignColumns: [{ table: 'customer_wallets', name: 'id' }],
        onDelete: 'cascade',
      },
      walletTopupsFk: {
        name: 'payload_locked_documents_rels_wallet_topups_fk',
        columns: ['wallet-topupsID'],
        foreignColumns: [{ table: 'wallet_topups', name: 'id' }],
        onDelete: 'cascade',
      },
      walletLedgerEntriesFk: {
        name: 'payload_locked_documents_rels_wallet_ledger_entries_fk',
        columns: ['wallet-ledger-entriesID'],
        foreignColumns: [{ table: 'wallet_ledger_entries', name: 'id' }],
        onDelete: 'cascade',
      },
      refundsFk: {
        name: 'payload_locked_documents_rels_refunds_fk',
        columns: ['refundsID'],
        foreignColumns: [{ table: 'refunds', name: 'id' }],
        onDelete: 'cascade',
      },
    },
    indexes: {
      deliveryFulfillmentOutboxIdIdx: {
        name: 'payload_locked_documents_rels_delivery_fulfillment_outbox_id_id',
        on: 'delivery-fulfillment-outboxID',
      },
      deliveryFulfillmentAttemptsIdIdx: {
        name: 'payload_locked_documents_rels_delivery_fulfillment_attempts_id_',
        on: 'delivery-fulfillment-attemptsID',
      },
      payloadJobsIdIdx: {
        name: 'payload_locked_documents_rels_payload_jobs_id_idx',
        on: 'payload-jobsID',
      },
      appRatingsIdIdx: {
        name: 'payload_locked_documents_rels_app_ratings_id_idx',
        on: 'app-ratingsID',
      },
      appRatingHistoryIdIdx: {
        name: 'payload_locked_documents_rels_app_rating_history_id_idx',
        on: 'app-rating-historyID',
      },
      deliveryLocationHistoryIdIdx: {
        name: 'payload_locked_documents_rels_delivery_location_history_id_idx',
        on: 'delivery-location-historyID',
      },
      customerWalletsIdIdx: {
        name: 'payload_locked_documents_rels_customer_wallets_id_idx',
        on: 'customer-walletsID',
      },
      walletTopupsIdIdx: {
        name: 'payload_locked_documents_rels_wallet_topups_id_idx',
        on: 'wallet-topupsID',
      },
      walletLedgerEntriesIdIdx: {
        name: 'payload_locked_documents_rels_wallet_ledger_entries_id_idx',
        on: 'wallet-ledger-entriesID',
      },
      refundsIdIdx: {
        name: 'payload_locked_documents_rels_refunds_id_idx',
        on: 'refundsID',
      },
    },
  },
  orders: {
    name: 'orders',
    columns: {
      checkoutIdempotencyKey: column('varchar', 'checkout_idempotency_key'),
      checkoutAddressId: column('varchar', 'checkout_address_id'),
      checkoutContextHash: column('varchar', 'checkout_context_hash'),
    },
  },
}

export const preserveExistingSchema: NonNullable<PostgresAdapterArgs['beforeSchemaInit']>[number] = ({
  adapter,
  schema,
}) => {
  const additions: RawTables = {}

  const mergeTable = (tableName: string, preservedTable: RawTable) => {
    const currentTable = adapter.rawTables[tableName]
    if (!currentTable) {
      throw new Error(`Cannot preserve columns on missing Payload table "${tableName}"`)
    }

    currentTable.columns = { ...preservedTable.columns, ...currentTable.columns }
    currentTable.indexes = { ...preservedTable.indexes, ...currentTable.indexes }
    currentTable.foreignKeys = { ...preservedTable.foreignKeys, ...currentTable.foreignKeys }
  }

  for (const [tableName, preservedTable] of Object.entries(preservedRawTables)) {
    if (adapter.rawTables[tableName]) {
      mergeTable(tableName, preservedTable)
    } else {
      additions[tableName] = preservedTable
    }
  }
  for (const [tableName, preservedTable] of Object.entries(preservedColumns)) {
    mergeTable(tableName, preservedTable)
  }

  const rawTables: RawTables = {}
  let additionsInserted = false
  for (const [tableName, table] of Object.entries(adapter.rawTables)) {
    if (!additionsInserted && tableName === 'payload_locked_documents_rels') {
      Object.assign(rawTables, additions)
      additionsInserted = true
    }
    rawTables[tableName] = table
  }
  if (!additionsInserted) {
    Object.assign(rawTables, additions)
  }
  adapter.rawTables = rawTables

  return schema
}
