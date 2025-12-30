export default function AdminTable({ products }) {
    return (
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Product</th>
              <th className="p-2 border">Total</th>
              <th className="p-2 border">Live</th>
              <th className="p-2 border">Pending</th>
              <th className="p-2 border">Confirmed</th>
              <th className="p-2 border">Expired</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="text-center">
                <td className="p-2 border">{p.name}</td>
                <td className="p-2 border">{p.total_stock}</td>
                <td className="p-2 border">{p.live_stock}</td>
                <td className="p-2 border">{p.pending}</td>
                <td className="p-2 border">{p.confirmed}</td>
                <td className="p-2 border">{p.expired}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  