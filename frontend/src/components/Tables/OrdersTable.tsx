import type { OrderType } from "@/types/Types";
import DotVerticalIcon from "@icons/dots-vertical.svg?react";
import { useProductsContext } from "@/context/ProductsContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UpdateProductModal from "@/modals/UpdateProductModal";
import { cn } from "@/utils/common";

interface OrdersTableProps {
  isLoading: boolean;
  setConfirmDeleteOpen: React.Dispatch<React.SetStateAction<boolean>>;

  orders: OrderType[];
  sortBy: "date" | "total" | "status" | null;
  selectedOrders: string[];
  setSelectedOrders: React.Dispatch<React.SetStateAction<string[]>>;
}

const OrdersTable = ({
  isLoading,
  sortBy,
  setConfirmDeleteOpen,

  orders,
  selectedOrders,
  setSelectedOrders,
}: OrdersTableProps) => {
  const { searchTerm } = useProductsContext();

  const [isUpdateModalOpen, setUpdateModalOpen] = useState<{
    orderId: string;
    open: boolean;
  }>({ orderId: "", open: false });

  const [isActionOpen, setActionOpen] = useState<{
    open: boolean;
    id: string;
  } | null>(null);
  const navigate = useNavigate();

  const handleCheck = (id: string) => {
    setSelectedOrders((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id],
    );
  };

  let sortedOrders = [...orders];

  if (sortBy === "date") {
    sortedOrders.sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
    );
  } else if (sortBy === "total") {
    sortedOrders.sort((a, b) => a.total - b.total);
  } else if (sortBy === "status") {
    const order = ["pending", "paid", "shipped", "completed", "cancelled"];
    sortedOrders.sort(
      (a, b) => order.indexOf(a.status) - order.indexOf(b.status),
    );
  }

  const searchedOrders = sortedOrders.filter(
    (o) =>
      searchTerm.includes(o.guestKey.split("-")[0]) ||
      o.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      searchTerm.includes(String(o.orderNumber)),
  );

  const filteredOrders = searchTerm.length > 0 ? searchedOrders : sortedOrders;

  const allSelected = filteredOrders.every((p) =>
    selectedOrders.includes(p.id),
  );

  const actionOptions: { name: string; action: (id: string) => void }[] = [
    {
      name: "details",
      action: (guestKey) => navigate(`/orders/view/${guestKey}`),
    },
    {
      name: "update",
      action: (id) => setUpdateModalOpen({ orderId: id, open: true }),
    },
    {
      name: "delete",
      action: (id) => {
        setSelectedOrders([id]);
        setConfirmDeleteOpen(true);
      },
    },
  ];

  const formatDate = (date: Date) => {
    const now = new Date();
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();
    const dayText = isToday ? "Today" : date.toLocaleDateString("en-US");
    const timeText = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${dayText} at ${timeText}`;
  };

  if (isLoading) {
    return <p>Loading</p>;
  }

  return (
    <>
      <table className="w-full">
        <thead>
          <tr className=" bg-light-gray text-gray-500">
            <th className="flex gap-2 items-center text-start p-2 font-medium">
              <input
                type="checkbox"
                className="w-4 h-4 hover:cursor-pointer"
                onChange={() => {
                  if (allSelected) {
                    setSelectedOrders([]);
                  } else {
                    setSelectedOrders(filteredOrders.map((p) => p.id));
                  }
                }}
              />
              <span>Order</span>
            </th>
            <th className="text-start p-2 font-medium">Date</th>
            <th className="text-start p-2 font-medium">Client</th>
            <th className="text-start p-2 font-medium">Guest Key</th>
            <th className="text-start p-2 font-medium">Status</th>
            <th className="text-start p-2 font-medium">Total</th>
            <th className="text-start p-2 font-medium flex justify-end items-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map((order) => (
            <tr
              className="border-b border-b-gray-200 font-medium hover:bg-gray-100"
              key={order.id}
            >
              <td
                className="flex gap-2 items-center px-2 py-1 hover:cursor-pointer"
                onClick={() => handleCheck(order.id)}
              >
                <input
                  type="checkbox"
                  readOnly
                  checked={selectedOrders.includes(order.id)}
                  className="w-4 h-4"
                />

                <p className="font-semibold!">#{order.orderNumber}</p>
              </td>
              <td className="px-2 py-1 font-normal">
                {formatDate(new Date(order.created_at))}
              </td>
              <td className="px-2 py-1 font-normal">{order.email}</td>
              <td className="px-2 py-1 font-normal">
                {order.guestKey.split("-")[0]}
              </td>
              <td className={cn("flex items-center py-1")}>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-center font-normal",
                    {
                      "bg-yellow-100 text-yellow-800":
                        order.status === "pending",
                      "bg-blue-100 text-blue-800": order.status === "paid",
                      "bg-purple-100 text-purple-800":
                        order.status === "shipped",
                      "bg-green-100 text-green-800":
                        order.status === "completed",
                      "bg-red-100 text-red-800": order.status === "cancelled",
                    },
                  )}
                >
                  {order.status}
                </span>
              </td>
              <td className="px-2 py-1 font-normal">{order.total}€</td>
              <td className="px-2 py-1 font-normal flex justify-end relative">
                <button
                  onClick={() =>
                    isActionOpen?.id === order.id
                      ? setActionOpen(null)
                      : setActionOpen({ open: true, id: order.id })
                  }
                >
                  <DotVerticalIcon className="text-gray-500" />
                </button>
                {isActionOpen?.open && isActionOpen.id === order.id && (
                  <div className="rounded-lg absolute flex flex-col items-start top-5 right-8 shadow-xl bg-gray-50 border border-gray-200 z-10">
                    {actionOptions.map((action) => (
                      <button
                        key={action.name}
                        className={cn(
                          "px-3 py-2 text-start w-full font-medium rounded-lg capitalize",
                          action.name === "update"
                            ? "cursor-not-allowed"
                            : "hover:bg-gray-100",
                        )}
                        disabled={action.name === "update"}
                        onClick={() =>
                          action.name === "details"
                            ? action.action(order.guestKey)
                            : action.action(order.id)
                        }
                      >
                        {action.name}
                      </button>
                    ))}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <UpdateProductModal
        open={isUpdateModalOpen?.open}
        onClose={() =>
          setUpdateModalOpen((prev) => ({
            ...prev,
            open: false,
          }))
        }
        productId={isUpdateModalOpen.orderId}
      />
    </>
  );
};

export default OrdersTable;
