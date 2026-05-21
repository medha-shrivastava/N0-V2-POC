"use client";

import { parseAsInteger, parseAsString, useQueryState } from "nuqs";

export function useProjectFilters() {
  const [search, setSearch] = useQueryState("search", parseAsString.withDefault(""));
  const [status, setStatus] = useQueryState("status", parseAsString.withDefault("all"));
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  return { search, setSearch, status, setStatus, page, setPage };
}

