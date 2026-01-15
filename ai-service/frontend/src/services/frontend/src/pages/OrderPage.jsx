import { createOrder } from "../services/orderService";

export default function OrderPage() {
  const placeOrder = async () => {
    const order = await createOrder({
      items: ["Burger", "Fries"],
      totalPrice: 120
    });
    alert(`Token: ${order.tokenNumber}, ETA: ${order.predictedETA} mins`);
  };

  return (
    <button onClick={placeOrder} className="p-3 bg-blue-600 text-white">
      Place Order
    </button>
  );
}
