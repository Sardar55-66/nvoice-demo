import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

async function fetchInvoices() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default function InvoiceList() {
  const [search, setSearch] = useState("");
  const { data: invoices = [], isLoading, error } = useQuery({
    queryKey: ["invoices"],
    queryFn: fetchInvoices,
  });

  if (isLoading) return <p className="text-gray-500">Загрузка...</p>;
  if (error) return <p className="text-red-500">Ошибка загрузки данных</p>;

  const filtered = invoices.filter((inv) =>
    inv.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">Invoices</h1>

      <input
        type="text"
        placeholder="Поиск по названию..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      <ul className="space-y-3">
        {filtered.map((inv) => (
          <li
            key={inv.id}
            className="p-4 border rounded-lg shadow-sm hover:bg-gray-50 transition"
          >
            <h2 className="font-semibold">{inv.title}</h2>
            <p className="text-gray-600">{inv.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}