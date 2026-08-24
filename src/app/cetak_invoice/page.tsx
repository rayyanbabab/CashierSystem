import React, { Suspense } from "react";
import CetakInvoiceClient from "./CetakInvoiceClient";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={<div>Memuat data...</div>}>
      <CetakInvoiceClient />
    </Suspense>
  );
}


