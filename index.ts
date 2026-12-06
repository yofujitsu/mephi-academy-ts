type DeliveryMethod = "pickup" | "courier";

interface Order {
  title: string;
  unitPrice: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

const DELIVERY_COST: Record<DeliveryMethod, number> = {
  pickup: 0,
  courier: 300,
};

const URGENCY_COST = 500;

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const delivery = DELIVERY_COST[order.delivery];
  const urgency = order.urgent ? URGENCY_COST : 0;
  const total = subtotal + delivery + urgency;

  return { subtotal, delivery, urgency, total };
}

function validateOrder(order: Order): string | null {
  if (order.title.trim() === "") {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.title}»: ${error}`);
    return;
  }

  const result = calculateOrder(order);
  console.log(
    `${order.title} | подытог: ${result.subtotal} | доставка: ${result.delivery} | ` +
      `срочность: ${result.urgency} | итого: ${result.total}`,
  );
}

const orders: Order[] = [
  { title: "Набор стикеров", unitPrice: 250, quantity: 4, delivery: "pickup", urgent: false },
  { title: "Футболка", unitPrice: 1200, quantity: 2, delivery: "courier", urgent: true },
  { title: "Значок", unitPrice: 150, quantity: 0, delivery: "pickup", urgent: false },
  { title: "Плакат", unitPrice: -100, quantity: 1, delivery: "courier", urgent: false },
];

for (const order of orders) {
  printOrder(order);
}
