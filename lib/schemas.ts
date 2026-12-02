import { z } from "zod";

// --- Auth ---

export const signupSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[a-z]/, "Include at least one lowercase letter")
    .regex(/[0-9]/, "Include at least one number"),
  full_name: z.string().min(2, "Full name is required"),
  phone: z
    .string()
    .min(10, "Enter a valid Indian phone number")
    .max(15, "Phone number too long"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const magicLinkSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

// --- Boxes ---

export const pickupRequestSchema = z.object({
  boxCount: z.coerce
    .number()
    .int()
    .min(1, "At least one box is required")
    .max(20, "Maximum 20 boxes per request"),
  labels: z
    .string()
    .min(1, "At least one box label is required")
    .max(500, "Labels too long"),
  addressLine1: z.string().min(1, "Address line 1 is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z
    .string()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit Indian pincode"),
  scheduledDate: z.string().min(1, "Pickup date is required"),
  timeSlot: z.string().min(1, "Time slot is required"),
});

export type PickupRequestInput = z.infer<typeof pickupRequestSchema>;

// --- Delivery ---

export const deliveryRequestSchema = z.object({
  boxId: z.string().uuid("Invalid box"),
  requestedDate: z.string().min(1, "Delivery date is required"),
  timeSlot: z.string().min(1, "Time slot is required"),
  deliveryAddressLine1: z.string().min(1, "Address line 1 is required"),
  deliveryAddressLine2: z.string().optional(),
  deliveryCity: z.string().min(1, "City is required"),
  deliveryState: z.string().min(1, "State is required"),
  deliveryPincode: z
    .string()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit Indian pincode"),
});

export type DeliveryRequestInput = z.infer<typeof deliveryRequestSchema>;

// --- Warehouse item ---

export const catalogItemSchema = z.object({
  boxId: z.string().uuid("Invalid box"),
  name: z.string().min(1, "Item name is required").max(100, "Name too long"),
  category: z.string().min(1, "Category is required").max(50, "Category too long"),
});

export type CatalogItemInput = z.infer<typeof catalogItemSchema>;
