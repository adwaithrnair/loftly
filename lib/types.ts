export type Role = "customer" | "warehouse_staff";

export type BoxStatus =
  | "pickup_scheduled"
  | "in_warehouse"
  | "out_for_delivery"
  | "returned";

export type DeliveryStatus = "pending" | "dispatched" | "delivered";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: Role;
  created_at: string;
}

export interface Box {
  id: string;
  box_code: string;
  user_id: string;
  label: string | null;
  box_type: "standard" | "suitcase" | "custom";
  monthly_rate_inr: number;
  status: BoxStatus;
  pickup_address: Json | null;
  scheduled_date: string | null;
  created_at: string;
}

export interface BoxItem {
  id: string;
  box_id: string;
  user_id: string;
  name: string;
  category: string;
  image_path: string | null;
  cataloged_by: string | null;
  created_at: string;
}

export interface DeliveryRequest {
  id: string;
  box_id: string;
  user_id: string;
  requested_date: string;
  time_slot: string;
  delivery_address: Json | null;
  status: DeliveryStatus;
  created_at: string;
}

type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

export interface BoxWithItems extends Box {
  items: BoxItem[];
}
