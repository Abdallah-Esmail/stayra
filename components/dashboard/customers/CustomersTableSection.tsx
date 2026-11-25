import { connection } from "next/server";
import CustomersExplorer from "./CustomersExplorer";
import { getCustomers } from "./customers-data";

/** Async server component: fetches customers, then hands them to the client explorer. */
export default async function CustomersTableSection() {
  await connection(); // mock data is relative to "today"; remove if your API doesn't need it
  const customers = await getCustomers();
  return <CustomersExplorer customers={customers} />;
}
