import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

// Online order mein ye fields zaroori hain, POS sale mein nahi
function requiredForOnline(this: { source?: string }): boolean {
  return this.source !== "pos";
}

const AllocationSchema = new Schema(
  {
    warehouse: {
      type: Schema.Types.ObjectId,
      ref: "Warehouse",
      required: true,
    },
    quantity: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const OrderItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    nameSnapshot: { type: String, required: true },
    skuSnapshot: { type: String, default: "" },
    imageSnapshot: { type: String, default: "" },
    variations: [{ type: Schema.Types.ObjectId, ref: "ProductVariation" }],
    variantLabel: { type: String, default: "" },
    variantKey: { type: String, default: "" },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    lineTotal: { type: Number, required: true, min: 0 },
    allocations: { type: [AllocationSchema], default: [] },
  },
  { _id: false }
);

const StatusHistorySchema = new Schema(
  {
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      required: true,
    },
    note: { type: String, default: "", trim: true, maxlength: 500 },
    changedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },

    // Order kahan se aaya: online store se ya POS counter se
    source: {
      type: String,
      enum: ["online", "pos"],
      default: "online",
      required: true,
      index: true,
    },

    customer: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true },
    customerSnapshot: {
      // POS mein walk-in customer ke liye name "Walk-in Customer" rakhein
      name: { type: String, required: true, trim: true },
      email: { type: String, required: requiredForOnline, default: "", trim: true, lowercase: true },
      phone: { type: String, required: requiredForOnline, default: "", trim: true },
    },
    shippingAddress: {
      name: { type: String, required: requiredForOnline, default: "", trim: true },
      phone: { type: String, required: requiredForOnline, default: "", trim: true },
      line1: { type: String, required: requiredForOnline, default: "", trim: true },
      line2: { type: String, default: "", trim: true },
      city: { type: String, required: requiredForOnline, default: "", trim: true },
      state: { type: String, required: requiredForOnline, default: "", trim: true },
      postalCode: { type: String, required: requiredForOnline, default: "", trim: true },
      country: { type: String, required: requiredForOnline, default: "", trim: true },
    },
    items: { type: [OrderItemSchema], required: true, minlength: 1 },
    subtotal: { type: Number, required: true, min: 0 },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    discountAmount: { type: Number, default: 0, min: 0 },
    shippingFee: { type: Number, required: true, min: 0, default: 0 },
    taxRate: { type: Number, default: 0, min: 0 },
    taxAmount: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending",
      index: true,
    },
    paymentMethod: {
      type: String,
      // cod/card = online store, cash/online = POS counter (card dono mein)
      enum: ["cod", "card", "cash", "online"],
      default: "cod",
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
      required: true,
    },
    // Card ka sirf safe data. Poora number / CVC kabhi store nahi hota.
    paymentDetails: {
      cardHolder: { type: String, default: "", trim: true },
      cardBrand: { type: String, default: "", trim: true },
      cardLast4: { type: String, default: "", trim: true },
    },
    // Sirf POS sales ke liye
    pos: {
      cashier: { type: Schema.Types.ObjectId, ref: "User", default: null },
      amountReceived: { type: Number, default: 0, min: 0 },
      changeGiven: { type: Number, default: 0, min: 0 },
    },
    statusHistory: { type: [StatusHistorySchema], default: [] },
  },
  { timestamps: true }
);

OrderSchema.index({ customer: 1, createdAt: -1 });
OrderSchema.index({ status: 1, createdAt: -1 });
OrderSchema.index({ source: 1, createdAt: -1 });

export type OrderDoc = InferSchemaType<typeof OrderSchema>;

const Order: Model<OrderDoc> =
  (mongoose.models.Order as Model<OrderDoc>) ||
  mongoose.model<OrderDoc>("Order", OrderSchema);

export default Order;