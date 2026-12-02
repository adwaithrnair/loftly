"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Plus, Box as BoxIcon, Package, Calendar, RupeeSign as Rupee, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Sheet } from "@/components/ui/sheet";
import { supabase } from "@/lib/supabase/server";
import { formatINR, formatDate, boxCode } from "@/lib/utils";
import { PickupRequestInput } from "@/lib/schemas";
import type { Box } from "@/lib/types";

const BOX_TYPES = [
  { value: "standard", label: "Standard Box" },
  { value: "suitcase", label: "Suitcase" },
  { value: "custom", label: "Custom Size" },
];

const TIME_SLOTS = [
  "09:00 - 11:00",
  "11:00 - 13:00",
  "13:00 - 15:00",
  "15:00 - 17:00",
  "17:00 - 19:00",
];

export default function DashboardPage() {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [loading, setLoading] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    loadBoxes();
  }, []);

  const loadBoxes = async () => {
    const { data, error } = await supabase
      .from("boxes")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setBoxes(data as Box[]);
    setLoading(false);
  };

  const filtered = useMemo(() => {
    return boxes.filter((b) => {
      const matchSearch =
        b.label?.toLowerCase().includes(search.toLowerCase()) ||
        b.box_code.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        statusFilter === "all" || b.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [boxes, search, statusFilter]);

  const totalItems = boxes.reduce((sum, b) => sum + 0, 0);

  const openSheet = () => setSheetOpen(true);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#FAFAFA]">Dashboard</h1>
          <p className="text-[#A1A1AA] text-sm">Manage your stored boxes and inventory.</p>
        </div>
        <Button onClick={openSheet}>
          <Plus className="w-4 h-4 mr-2" /> Schedule Pickup
        </Button>
      </div>

      {/* Telemetry bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padded={false} className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#38BDF8]/10 text-[#38BDF8]">
              <BoxIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#A1A1AA] uppercase tracking-wider">Active boxes</p>
              <p className="text-xl font-bold text-[#FAFAFA] mono">{boxes.length}</p>
            </div>
          </div>
        </Card>
        <Card padded={false} className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#FACC15]/10 text-[#FACC15]">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#A1A1AA] uppercase tracking-wider">Cataloged items</p>
              <p className="text-xl font-bold text-[#FAFAFA] mono">{totalItems}</p>
            </div>
          </div>
        </Card>
        <Card padded={false} className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#F43F5E]/10 text-[#F43F5E]">
              <Rupee className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#A1A1AA] uppercase tracking-wider">Monthly subscription</p>
              <p className="text-xl font-bold text-[#FAFAFA] mono">{formatINR(boxes.length * 500)}</p>
            </div>
          </div>
        </Card>
      </div>

      <Separator />

      {/* Search & filter */}
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B80]" />
          <Input
            placeholder="Search items or box label…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="relative w-full md:w-64">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B80]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="flex h-10 w-full rounded-lg border border-[rgba(255,255,255,0.14)] bg-[#121215]/50 px-3 py-2 pl-9 text-sm text-[#FAFAFA] focus:outline-none focus:ring-1 focus:ring-[#38BDF8] appearance-none"
          >
            <option value="all">All statuses</option>
            <option value="pickup_scheduled">Pickup scheduled</option>
            <option value="in_warehouse">In warehouse</option>
            <option value="out_for_delivery">Out for delivery</option>
            <option value="returned">Returned</option>
          </select>
        </div>
      </div>

      {/* Boxes list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-3 animate-pulse rounded-xl bg-[#121215] h-64"></div>
        ) : filtered.length === 0 ? (
          <div className="col-span-3 flex flex-col items-center justify-center py-16 text-center">
            <BoxIcon className="w-12 h-12 text-[#6B6B80] mb-3" />
            <h3 className="text-lg font-medium text-[#FAFAFA]">No boxes yet</h3>
            <p className="text-[#A1A1AA] text-sm">Schedule your first pickup to store your stuff.</p>
          </div>
        ) : (
          filtered.map((box) => (
            <motion.div
              key={box.id}
              whileHover={{ y: -4 }}
              className="surface-card border-card rounded-xl p-5 group cursor-pointer"
              onClick={() => {}}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider">
                  {box.box_code}
                </span>
                <Badge variant="secondary" className="text-[10px]">
                  {box.box_type}
                </Badge>
              </div>
              <h3 className="font-bold text-[#FAFAFA] mb-1">{box.label || "Untitled box"}</h3>
              <p className="text-xs text-[#A1A1AA] mb-4">
                {formatDate(box.created_at)} • {formatINR(box.monthly_rate_inr)}/month
              </p>
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3 text-[#6B6B80]" />
                <span className="text-xs text-[#FAFAFA]">
                  {box.status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </span>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <Button variant="ghost" size="sm" className="flex-1" onClick={(e) => { e.stopPropagation(); }}>
                  View items
                </Button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Schedule pickup sheet */}
      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Schedule a Pickup"
        description="We collect your packed boxes from your doorstep."
      >
        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSheetOpen(false); }}>
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#FAFAFA]">Box count</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">−</Button>
              <span className="w-8 text-center font-mono text-[#FAFAFA]">1</span>
              <Button variant="outline" size="sm">+</Button>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#FAFAFA]">Box labels</p>
            <Input placeholder="e.g. Winter Clothes, Books, Kitchenware" />
          </div>
          <Separator />
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#FAFAFA]">Pickup address (India)</p>
            <Input placeholder="House no. and street" />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="City" />
              <Input placeholder="State" />
            </div>
            <Input placeholder="6-digit Pincode" maxLength={6} />
          </div>
          <Separator />
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#FAFAFA]">Date & time slot</p>
            <Input type="date" />
            <select className="flex h-10 w-full rounded-lg border border-[rgba(255,255,255,0.14)] bg-[#121215]/50 px-3 text-sm text-[#FAFAFA] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]">
              {TIME_SLOTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <Button type="submit" className="w-full">Request pickup</Button>
        </form>
      </Sheet>
    </div>
  );
}
