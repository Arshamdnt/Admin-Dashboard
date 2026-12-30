import { cookies } from "next/headers";

export const PAGE_SIZES = [10, 25, 50] as const;
export const PAGE_SIZE_COOKIE = "page-size";

export async function getPageSize() {
  const value = Number((await cookies()).get(PAGE_SIZE_COOKIE)?.value);
  return PAGE_SIZES.find((size) => size === value) ?? 10;
}
