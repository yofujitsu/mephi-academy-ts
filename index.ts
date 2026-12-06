type DeliveryMethod = "pickup" | "courier";

interface Order {
  title: string;
  unitPrice: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}
