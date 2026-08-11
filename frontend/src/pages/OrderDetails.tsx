import { fetchOrderByGuestKey } from "@/queries/orders-queries";
import { cn } from "@/utils/common";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import NotFound from "./NotFound/NotFound";

const OrderDetails = () => {
  const { guestKey } = useParams();

  if (!guestKey) return null;

  const { data: order, isLoading } = useQuery({
    queryKey: ["order"],
    queryFn: () => fetchOrderByGuestKey(guestKey),
  });

  if (isLoading || !order) return <NotFound />;
  const orderDate = new Date(order.created_at);

  return (
    <div className="p-8 flex justify-center">
      <div className="bg-primary-bg p-8 flex flex-col gap-6 rounded-md xl:w-1/2 w-full">
        <h2>Order #{order.orderNumber}</h2>
        <div className="flex gap-4 items-center">
          <p className="text-lg! text-white! flex gap-2 items-center border-r-3 border-r-line-2 pr-4">
            Order date : {orderDate.toDateString()}
          </p>
          <p className="text-lg! text-white! flex gap-2 items-center">
            Status:{" "}
            <span
              className={cn("rounded-full px-2 py-0 text-center font-normal", {
                "bg-yellow-100 text-yellow-800": order.status === "pending",
                "bg-blue-100 text-blue-800": order.status === "paid",
                "bg-purple-100 text-purple-800": order.status === "shipped",
                "bg-green-100 text-green-800": order.status === "completed",
                "bg-red-100 text-red-800": order.status === "cancelled",
              })}
            >
              {order.status}
            </span>
          </p>
        </div>
        <div className="flex flex-col py-4 border-y-3 border-y-line-2 rounded-2xl items-center 2xl:w-2/3 w-full self-center">
          {order.orderItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-2 items-center py-4 px-3 justify-around w-full"
            >
              <div className="flex gap-2 items-center">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-26 h-26 rounded-lg"
                />
                <p className="text-lg! text-white!">{item.name}</p>
              </div>

              <div className="flex items-start">
                <div className="flex flex-col gap-2 items-start">
                  <p className="text-xl! font-semibold text-white!">
                    {item.price}€
                  </p>
                  <p className="text-lg! text-text-2!">
                    x{item.quantity} - ({item.price * item.quantity}€)
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-around border-b-3 border-b-line-2 pb-8">
          <div className="flex flex-col gap-2">
            <h3>Payment</h3>
            <p className="text-lg! text-text-2">Visa **56</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3>Delivery Address</h3>
            <p
              className="text-lg! text-text-2 uppercase"
              dangerouslySetInnerHTML={{
                __html: order.shippingAddress.replace(/\n/g, ",<br />"),
              }}
            ></p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="flex flex-col gap-2">
            <h3>Order Summary</h3>
            <div className="flex justify-between">
              <p className="text-lg! text-text-2">Subtotal:</p>
              <p className="text-lg! text-text-2">
                {Number(order.total).toFixed(2)}€
              </p>
            </div>
            <div className="flex gap-10">
              <p className="text-lg! text-text-2">Confirmation code:</p>
              <p className="text-lg! text-text-2 uppercase">
                {order.guestKey.split("-")[0]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
