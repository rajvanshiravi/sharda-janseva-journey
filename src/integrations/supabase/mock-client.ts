// MOCKED — in-memory fallback when Supabase environment variables are not configured.
// Data stored here is ephemeral and cleared when the container restarts.

import { SEEDED_NEWS_ITEMS, SEEDED_PUBLIC_STATEMENTS } from "@/lib/editorial-releases";

type Row = Record<string, unknown>;

interface QueryResult<T = Row[]> {
  data: T;
  error: null;
  count: number | null;
}

const memoryStore = new Map<string, Row[]>([
  ["news", SEEDED_NEWS_ITEMS.map((item) => ({ ...item }))],
  ["public_statements", SEEDED_PUBLIC_STATEMENTS.map((item) => ({ ...item }))],
]);

function getTableRows(table: string): Row[] {
  let rows = memoryStore.get(table);
  if (!rows) {
    rows = [];
    memoryStore.set(table, rows);
  }
  return rows;
}

function createQueryBuilder(table: string) {
  let mode: "select" | "insert" | "update" | "upsert" | "delete" = "select";
  let payload: Row | Row[] | undefined;
  let singleMode: "none" | "single" | "maybeSingle" = "none";
  let limitCount: number | undefined;
  const filters: Array<(row: Row) => boolean> = [];
  const sorters: Array<{ column: string; ascending: boolean }> = [];

  const execute = (): QueryResult<Row[] | Row | null> => {
    const rows = getTableRows(table);

    if (mode === "insert" && payload !== undefined) {
      const items = Array.isArray(payload) ? payload : [payload];
      const inserted = items.map((item) => ({
        id: item["id"] ?? crypto.randomUUID(),
        created_at: item["created_at"] ?? new Date().toISOString(),
        ...item,
      }));
      rows.push(...inserted);
      if (singleMode === "single" || singleMode === "maybeSingle") {
        return { data: inserted[0] ?? null, error: null, count: inserted.length };
      }
      return { data: inserted, error: null, count: inserted.length };
    }

    if (mode === "upsert" && payload !== undefined) {
      const items = Array.isArray(payload) ? payload : [payload];
      const upserted = items.map((item) => ({
        id: item["id"] ?? crypto.randomUUID(),
        ...item,
      }));
      rows.push(...upserted);
      if (singleMode === "single" || singleMode === "maybeSingle") {
        return { data: upserted[0] ?? null, error: null, count: upserted.length };
      }
      return { data: upserted, error: null, count: upserted.length };
    }

    if (mode === "update" && payload !== undefined && !Array.isArray(payload)) {
      const updated: Row[] = [];
      for (const row of rows) {
        if (filters.every((fn) => fn(row))) {
          Object.assign(row, payload);
          updated.push(row);
        }
      }
      if (singleMode === "single" || singleMode === "maybeSingle") {
        return { data: updated[0] ?? null, error: null, count: updated.length };
      }
      return { data: updated, error: null, count: updated.length };
    }

    if (mode === "delete") {
      const remaining: Row[] = [];
      const deleted: Row[] = [];
      for (const row of rows) {
        if (filters.every((fn) => fn(row))) deleted.push(row);
        else remaining.push(row);
      }
      memoryStore.set(table, remaining);
      return { data: deleted, error: null, count: deleted.length };
    }

    let result = rows.filter((row) => filters.every((fn) => fn(row)));
    for (const { column, ascending } of [...sorters].reverse()) {
      result = [...result].sort((a, b) => {
        const av = a[column];
        const bv = b[column];
        if (av === bv) return 0;
        if (av === null || av === undefined) return 1;
        if (bv === null || bv === undefined) return -1;
        const cmp = String(av).localeCompare(String(bv));
        return ascending ? cmp : -cmp;
      });
    }
    if (limitCount !== undefined) {
      result = result.slice(0, limitCount);
    }

    if (singleMode === "maybeSingle" || singleMode === "single") {
      return { data: result[0] ?? null, error: null, count: result.length };
    }
    return { data: result, error: null, count: result.length };
  };

  const builder = {
    select(_columns?: string) {
      return builder;
    },
    insert(values: Row | Row[]) {
      mode = "insert";
      payload = values;
      return builder;
    },
    update(values: Row) {
      mode = "update";
      payload = values;
      return builder;
    },
    upsert(values: Row | Row[]) {
      mode = "upsert";
      payload = values;
      return builder;
    },
    delete() {
      mode = "delete";
      return builder;
    },
    eq(column: string, value: unknown) {
      filters.push((row) => row[column] === value);
      return builder;
    },
    neq(column: string, value: unknown) {
      filters.push((row) => row[column] !== value);
      return builder;
    },
    gt(column: string, value: unknown) {
      filters.push((row) => String(row[column] ?? "") > String(value ?? ""));
      return builder;
    },
    gte(column: string, value: unknown) {
      filters.push((row) => String(row[column] ?? "") >= String(value ?? ""));
      return builder;
    },
    lt(column: string, value: unknown) {
      filters.push((row) => String(row[column] ?? "") < String(value ?? ""));
      return builder;
    },
    lte(column: string, value: unknown) {
      filters.push((row) => String(row[column] ?? "") <= String(value ?? ""));
      return builder;
    },
    is(column: string, value: unknown) {
      filters.push((row) => row[column] === value);
      return builder;
    },
    not(column: string, operator: string, value: unknown) {
      if (operator === "is") {
        filters.push((row) => row[column] !== value);
      }
      return builder;
    },
    in(column: string, values: unknown[]) {
      filters.push((row) => values.includes(row[column]));
      return builder;
    },
    order(column: string, options?: { ascending?: boolean }) {
      sorters.push({ column, ascending: options?.ascending ?? true });
      return builder;
    },
    limit(count: number) {
      limitCount = count;
      return builder;
    },
    range(from: number, to: number) {
      limitCount = Math.max(0, to - from + 1);
      return builder;
    },
    single() {
      singleMode = "single";
      return builder;
    },
    maybeSingle() {
      singleMode = "maybeSingle";
      return builder;
    },
    then<TResult1 = QueryResult<Row[] | Row | null>, TResult2 = never>(
      onfulfilled?:
        ((value: QueryResult<Row[] | Row | null>) => TResult1 | PromiseLike<TResult1>) | null,
      onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
    ) {
      return Promise.resolve(execute()).then(onfulfilled, onrejected);
    },
  };

  return builder;
}

export function createMockSupabaseClient() {
  return {
    from: (table: string) => createQueryBuilder(table),
    rpc: async () => ({ data: null, error: null }),
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
      getClaims: async () => ({ data: null, error: { message: "No auth configured" } }),
      signInWithPassword: async () => ({
        data: { user: null, session: null },
        error: { message: "Supabase auth not configured in local preview" },
      }),
      signOut: async () => ({ error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
    },
    storage: {
      from: () => ({
        getPublicUrl: (path: string) => ({ data: { publicUrl: path } }),
        upload: async () => ({ data: null, error: null }),
      }),
    },
  };
}
