"use client";

import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

interface ItemData {
  kode_produk: string;
  qty: number;
  diskon: number;
}

interface InvoiceData {
  tanggal: string;
  total_bayar: string;
  items: ItemData[];
}

interface produk {
  kode_produk: string;
  nama_produk: string;
  harga_customer: number;
  satuan: string;
}

const CetakInvoiceClient = () => {
  const searchParams = useSearchParams();
  const invoiceParam = searchParams.get("invoice");

  const [produk, setProduk] = useState<produk[]>([]);
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);

  useEffect(() => {
    if (invoiceParam) {
      try {
        const decodedInvoice = decodeURIComponent(invoiceParam);
        const dataObject = JSON.parse(decodedInvoice) as InvoiceData;
        setInvoiceData(dataObject);
      } catch (error) {
        console.error("Gagal memproses data invoice:", error);
      }
    }

    const token = localStorage.getItem("token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/produk`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((dataProduk) => {
        setProduk(dataProduk);
      })
      .catch((err) => console.error(err));
  }, [invoiceParam]);

  useEffect(() => {
    if (invoiceData && produk.length > 0) {
      const timer = setTimeout(() => {
        window.print();
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [invoiceData, produk]);

  if (!invoiceData || produk.length === 0) {
    return <div>Memuat data atau data tidak valid...</div>;
  }

  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");

  function formatRupiah(value: string | number) {
    const numberString = value.toString().replace(/\D/g, "");
    return numberString.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  return (
    <>
      <style jsx global>
        {`
          @media print {
            @page {
              size: 75mm auto;
              margin: 0;
              padding: 0;
            }

            body {
              margin: 0 !important;
              padding: 0 !important;
            }

            .invoice-container {
              width: 75mm;
              max-width: 75mm;
            }
          }
        `}
      </style>
      <section className="invoice-container m-auto">
        <div className="border-b-2 border-dashed border-black py-5 text-center">
          <h1 className="mb-3 text-4xl">ANEKA JAYA SPORT</h1>
          <p className="text-sm">
            Jl. Petratean, no2, Kec. Pekalipan, Kota Cirebon, Jawa Barat 45117
          </p>
          <p className="text-sm">Telp: 0857-2304-1623</p>
        </div>
        <div className="flex flex-col gap-y-5 border-b-2 border-dashed border-black py-5 text-sm">
          <div className="flex justify-between">
            <h1>Tanggal Pembayaran</h1>
            <p>{invoiceData.tanggal}</p>
          </div>
          <div className="flex justify-between">
            <h1>Waktu Pembayaran</h1>
            <p>
              {hours}:{minutes}:{seconds}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-y-5 border-b-2 border-dashed border-black py-5 text-sm">
          {invoiceData.items.map((item, index) => (
            <div key={index} className="flex justify-between">
              <div className="w-[40%]">
                <h1>
                  {index + 1}. {produk.find((p) => p.kode_produk === item.kode_produk)?.nama_produk}
                </h1>
                <p className="uppercase">
                  {item.qty} {produk.find((p) => p.kode_produk === item.kode_produk)?.satuan} X {formatRupiah(String(produk.find((p) => p.kode_produk === item.kode_produk)?.harga_customer))}
                </p>
              </div>
              <div className="flex flex-col gap-y-3">
                <div className="flex flex-col items-end gap-x-5">
                  <h1>Diskon</h1>
                  <p>{item.diskon}%</p>
                </div>
                <div className="flex flex-col items-end gap-x-5">
                  <h1>Total Harga</h1>
                  <p>
                    Rp. {formatRupiah(String(item.qty * ((produk.find((items) => items.kode_produk === item.kode_produk)?.harga_customer as number) - (produk.find((items) => items.kode_produk === item.kode_produk)?.harga_customer as number) * (item.diskon / 100))))}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-y-2 border-b-2 border-dashed border-black py-5 text-sm">
          <div className="flex justify-between">
            <h1>Total</h1>
            <h1>
              Rp. {formatRupiah(String(invoiceData.items.reduce((total, item) => {
                const harga = produk.find((items) => items.kode_produk === item.kode_produk)?.harga_customer;
                return total + (harga as number) * item.qty - (harga as number) * item.qty * (item.diskon / 100);
              }, 0)))}
            </h1>
          </div>
          <div className="flex justify-between">
            <p>Bayar</p>
            <p>Rp. {formatRupiah(invoiceData.total_bayar)}</p>
          </div>
          <div className="flex justify-between">
            <p>Kembali</p>
            <p>
              Rp. {formatRupiah(String(Number(invoiceData.total_bayar) - invoiceData.items.reduce((total, item) => {
                const harga = produk.find((items) => items.kode_produk === item.kode_produk)?.harga_customer;
                return total + (harga as number) * item.qty - (harga as number) * item.qty * (item.diskon / 100);
              }, 0)))}
            </p>
          </div>
        </div>
        <div className="pt-6 text-center text-xl">
          <h1>
            Terimakasih <hr /> Telah Berbelanja
          </h1>
        </div>
      </section>
    </>
  );
};

export default CetakInvoiceClient;
