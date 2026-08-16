export interface RmaItem {
  id: string;
  order_id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  item_title: string;
  item_sku: string;
  return_reason: string;
  customer_photo_url: string | null;
  refund_amount: number;
  carrier_tracking_number: string | null;
  shipping_label_pdf_path: string | null;
  status: 'pending_review' | 'label_issued' | 'in_transit' | 'received_restocked' | 'refunded' | 'rejected';
  created_at: string;
}

export interface ReturnsOverviewData {
  requests: RmaItem[];
  pending_rma_count: number;
  in_transit_count: number;
  refunded_today_amount: number;
  return_rate_percent: number;
}
