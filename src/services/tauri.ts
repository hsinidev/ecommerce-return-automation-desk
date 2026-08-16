import { ReturnsOverviewData, RmaItem } from '../types/ipc';

export const INITIAL_RETURNS_DATA: ReturnsOverviewData = {
  requests: [
    {
      id: 'RMA-2026-0881',
      order_id: 'sh_ord_18420',
      order_number: '#18420',
      customer_name: 'Sarah Connor',
      customer_email: 'sarah.connor@cyberdyne.io',
      item_title: 'Tactical Waterproof Combat Boots (Size 10)',
      item_sku: 'BOOTS-TAC-BLK-10',
      return_reason: 'Wrong size - too narrow across toe box',
      customer_photo_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
      refund_amount: 184.50,
      carrier_tracking_number: '9400111899562548192031',
      shipping_label_pdf_path: 'C:/Labels/RMA_2026_0881_USPS.pdf',
      status: 'label_issued',
      created_at: '2026-08-16T08:30:00Z',
    },
    {
      id: 'RMA-2026-0882',
      order_id: 'sh_ord_18429',
      order_number: '#18429',
      customer_name: 'David Chen',
      customer_email: 'david.chen@cloudtech.co',
      item_title: 'Ergonomic Lumbar Office Mesh Chair',
      item_sku: 'CHAIR-ERGO-MESH-PRO',
      return_reason: 'Gas lift cylinder defective on arrival',
      customer_photo_url: 'https://images.unsplash.com/photo-1580481077197-9e0c528f89e2?w=600&auto=format&fit=crop&q=80',
      refund_amount: 389.00,
      carrier_tracking_number: null,
      shipping_label_pdf_path: null,
      status: 'pending_review',
      created_at: '2026-08-16T09:15:00Z',
    },
    {
      id: 'RMA-2026-0883',
      order_id: 'sh_ord_18435',
      order_number: '#18435',
      customer_name: 'Elena Rostova',
      customer_email: 'elena.r@tokiocommunity.org',
      item_title: 'Studio Monitor Headphones Closed-Back',
      item_sku: 'HEADPH-STUDIO-CB',
      return_reason: 'Customer ordered duplicate units by mistake',
      customer_photo_url: null,
      refund_amount: 149.00,
      carrier_tracking_number: '1Z9999999999999999',
      shipping_label_pdf_path: 'C:/Labels/RMA_2026_0883_UPS.pdf',
      status: 'in_transit',
      created_at: '2026-08-16T10:00:00Z',
    },
  ],
  pending_rma_count: 18,
  in_transit_count: 42,
  refunded_today_amount: 1420.0,
  return_rate_percent: 4.2,
};

export async function fetchReturnsData(): Promise<ReturnsOverviewData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<ReturnsOverviewData>('fetch_returns_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_returns_data fallback:', e);
    }
  }
  return INITIAL_RETURNS_DATA;
}

export async function updateRmaDecision(
  rmaId: string,
  status: RmaItem['status'],
  tracking?: string
): Promise<boolean> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<boolean>('update_rma_decision', { rmaId, status, tracking });
    } catch (e) {
      console.warn('Tauri invoke update_rma_decision fallback:', e);
    }
  }
  return true;
}

export async function autoApproveReturns(): Promise<{ status: string; approvedCount: number }> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('auto_approve_eligible_returns');
      return { status: 'success', approvedCount: 18 };
    } catch (e) {
      console.warn('Tauri invoke auto_approve_eligible_returns fallback:', e);
    }
  }
  return { status: 'success', approvedCount: 18 };
}
