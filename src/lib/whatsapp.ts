
import { business } from "@/config/business";
import type { CartItem } from "@/types";
import { products } from "@/data/products";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  deliveryMethod: string;
  notes: string;
}

export function createWhatsAppOrder(
  customer: OrderCustomer,
  items: CartItem[]
) {
  const orderProducts = items.map((item) => {
    const product = products.find(
      (product) => product.id === item.productId
    );

    if (!product || product.status !== "available" || item.quantity < 1) {
      throw new Error("Ada produk yang tidak tersedia.");
    }

    return {
      ...product,
      quantity: item.quantity,
      subtotal: product.price * item.quantity,
    };
  });

  if (orderProducts.length === 0) {
    throw new Error("Keranjang belanja masih kosong.");
  }

  const total = orderProducts.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  const productList = orderProducts
    .map(
      (item, index) =>
        `${index + 1}. ${item.name}\n` +
        `   ${item.quantity} x ${formatPrice(item.price)} = ${formatPrice(item.subtotal)}`
    )
    .join("\n\n");

  const message = `
*PESANAN BARU - ${business.name}*

*Data Pelanggan*
Nama: ${customer.name}
WhatsApp: ${customer.phone}
Metode: ${customer.deliveryMethod}
Alamat: ${customer.address || "-"}

*Detail Pesanan*
${productList}

*Total Belanja: ${formatPrice(total)}*

Catatan:
${customer.notes || "-"}

Mohon konfirmasi ketersediaan produk dan detail pesanan. Terima kasih.
  `.trim();

  const phoneNumber = business.whatsapp.replace(/\D/g, "");

  if (!phoneNumber) {
    throw new Error("Nomor WhatsApp bisnis belum dikonfigurasi.");
  }

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
