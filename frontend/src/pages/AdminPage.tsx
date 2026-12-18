import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../api/client';
import { Loading } from '../components/common/States';
import { orderService, voucherService } from '../services';
import type { Food, Order, Restaurant, Voucher } from '../types';
type Tab = 'restaurants' | 'foods' | 'vouchers' | 'orders';
export function AdminPage() {
  const [tab, setTab] = useState<Tab>('restaurants');
  const [data, setData] = useState<any[]>();
  const load = () => {
    setData(undefined);
    const req =
      tab === 'orders'
        ? orderService.list()
        : tab === 'vouchers'
          ? voucherService.list()
          : api.get(`/${tab}`);
    req.then(r => setData(r.data.data));
  };
  useEffect(load, [tab]);
  const remove = async (id: string) => {
    if (!confirm('Delete this record? This cannot be undone.')) return;
    try {
      await api.delete(`/${tab}/${id}`);
      toast.success('Deleted');
      load();
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Could not delete');
    }
  };
  const edit = async (row: any) => {
    const field =
      tab === 'orders'
        ? 'status'
        : tab === 'vouchers'
          ? 'description'
          : tab === 'foods'
            ? 'price'
            : 'name';
    const value = prompt(`New ${field}`, String(row[field]));
    if (!value) return;
    try {
      if (tab === 'orders') await orderService.status(row._id, value);
      else
        await api.put(`/${tab}/${row._id}`, { [field]: field === 'price' ? Number(value) : value });
      toast.success('Updated');
      load();
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Could not update');
    }
  };
  const create = async () => {
    if (tab === 'orders') return;
    const raw = prompt(`Paste a JSON object for the new ${tab.slice(0, -1)}.`);
    if (!raw) return;
    try {
      await api.post(`/${tab}`, JSON.parse(raw));
      toast.success('Created');
      load();
    } catch (e: any) {
      toast.error(e.response?.data?.message || e.message);
    }
  };
  return (
    <section className="section page-top">
      <div className="admin-head">
        <div>
          <span className="eyebrow">Development console</span>
          <h1>Foodie admin</h1>
          <p>Manage the catalogue, vouchers and fulfilment statuses.</p>
        </div>
        {tab !== 'orders' && (
          <button className="btn btn-primary" onClick={() => void create()}>
            <Plus /> Create {tab.slice(0, -1)}
          </button>
        )}
      </div>
      <div className="admin-tabs">
        {(['restaurants', 'foods', 'vouchers', 'orders'] as Tab[]).map(t => (
          <button className={tab === t ? 'active' : ''} onClick={() => setTab(t)} key={t}>
            {t}
          </button>
        ))}
      </div>
      {!data ? (
        <Loading />
      ) : (
        <div className="admin-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name / ID</th>
                <th>Details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row: Restaurant | Food | Voucher | Order) => (
                <tr key={row._id}>
                  <td>
                    <b>
                      {'name' in row
                        ? row.name
                        : 'code' in row
                          ? row.code
                          : `#${row._id.slice(-6)}`}
                    </b>
                  </td>
                  <td>
                    {'cuisine' in row
                      ? row.cuisine.join(', ')
                      : 'price' in row
                        ? `₹${row.price}`
                        : 'description' in row
                          ? row.description
                          : 'grandTotal' in row
                            ? `₹${row.grandTotal}`
                            : ''}
                  </td>
                  <td>
                    {'status' in row
                      ? row.status
                      : 'isOpen' in row
                        ? row.isOpen
                          ? 'Open'
                          : 'Closed'
                        : 'isAvailable' in row
                          ? row.isAvailable
                            ? 'Available'
                            : 'Unavailable'
                          : 'isActive' in row
                            ? row.isActive
                              ? 'Active'
                              : 'Inactive'
                            : ''}
                  </td>
                  <td>
                    <button onClick={() => void edit(row)}>
                      <Pencil />
                    </button>
                    {tab !== 'orders' && (
                      <button className="danger" onClick={() => void remove(row._id)}>
                        <Trash2 />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
