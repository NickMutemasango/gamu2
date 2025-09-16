import React from 'react';
import { Users, DollarSign, Clock } from 'lucide-react';
import { Order } from '../../types';

interface AdminDashboardProps {
  orders: Order[];
  highContrast: boolean;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ orders, highContrast }) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const accentColor = highContrast ? "text-yellow-300" : "text-amber-600";

  const totalRevenue = orders.reduce(
    (total, order) => total + parseFloat(order.total),
    0
  ).toFixed(2);

  const pendingOrders = orders.filter((order) => order.status === "pending_payment").length;

  return (
    <div className={`${cardClasses} p-6 rounded-xl mb-6 shadow-lg`}>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className={`${cardClasses} p-6 rounded-xl shadow-md`}>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${highContrast ? 'bg-yellow-300' : 'bg-amber-100'}`}>
              <Users className={highContrast ? "text-black" : "text-amber-800"} size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Total Orders</h3>
              <p className="text-2xl font-bold">{orders.length}</p>
            </div>
          </div>
        </div>

        <div className={`${cardClasses} p-6 rounded-xl shadow-md`}>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${highContrast ? 'bg-yellow-300' : 'bg-amber-100'}`}>
              <DollarSign className={highContrast ? "text-black" : "text-amber-800"} size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Revenue</h3>
              <p className="text-2xl font-bold">${totalRevenue}</p>
            </div>
          </div>
        </div>

        <div className={`${cardClasses} p-6 rounded-xl shadow-md`}>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${highContrast ? 'bg-yellow-300' : 'bg-amber-100'}`}>
              <Clock className={highContrast ? "text-black" : "text-amber-800"} size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Pending</h3>
              <p className="text-2xl font-bold">{pendingOrders}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`${cardClasses} p-6 rounded-xl shadow-lg`}>
        <h2 className="text-xl font-bold mb-6">Recent Orders</h2>
        <div className="space-y-4">
          {orders.length === 0 ? (
            <p className="text-center py-8 text-gray-500">No orders yet</p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className={`${
                  highContrast
                    ? "bg-gray-800 border-yellow-300"
                    : "bg-gray-50 border border-gray-200"
                } p-4 rounded-lg`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold">{order.customerName}</h3>
                    <p className="text-sm text-gray-500">{order.timestamp}</p>
                    <p className="font-medium">Total: ${order.total}</p>
                  </div>
                  <div>
                    {order.status === "pending_payment" && (
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded text-sm">
                        Pending
                      </span>
                    )}
                    {order.status === "payment_successful" && (
                      <span className="bg-green-500 text-white px-3 py-1 rounded text-sm">
                        Paid
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-sm">
                  <p>
                    <strong>Items:</strong>{" "}
                    {order.items
                      .map((item) => `${item.name} (x${item.quantity})`)
                      .join(", ")}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;