import React, { useState } from 'react';
import { Camera, CheckCircle2, XCircle, FileText, Printer, ArrowRight, ShieldCheck } from 'lucide-react';
import { RmaItem } from '../types/ipc';

interface CenterInspectionStudioProps {
  rma: RmaItem;
  onApproveAndIssueLabel: (rmaId: string) => void;
  onRejectRma: (rmaId: string) => void;
  onExecuteRefund: (rmaId: string) => void;
}

export const CenterInspectionStudio: React.FC<CenterInspectionStudioProps> = ({
  rma,
  onApproveAndIssueLabel,
  onRejectRma,
  onExecuteRefund,
}) => {
  return (
    <div className="flex-1 bg-[#06070a] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* RMA Order Summary Header */}
      <div className="bg-[#0e1017] border border-[#242c3f] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d97706]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-extrabold text-white">{rma.item_title}</h2>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30">
                {rma.id}
              </span>
            </div>
            <p className="text-xs text-[#94a3b8] font-mono mt-1.5">
              Customer: {rma.customer_name} ({rma.customer_email}) • Order: {rma.order_number}
            </p>
          </div>

          <div className="text-right">
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono">Authorized Refund Value</div>
            <div className="text-2xl font-mono font-bold text-[#10b981]">
              ${rma.refund_amount.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Uploaded Photo Inspection Zoom */}
      <div className="bg-[#0e1017] border border-[#242c3f] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#f59e0b]" />
            <h3 className="font-bold text-white text-sm">Customer Flaw & Damage Inspection</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Policy Validated (Within 30 Days)</span>
          </span>
        </div>

        {rma.customer_photo_url ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-64 rounded-xl overflow-hidden border border-[#242c3f] bg-black">
              <img
                src={rma.customer_photo_url}
                alt="Customer Return Inspection"
                className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
              />
            </div>

            <div className="bg-[#06070a] p-4 rounded-xl border border-[#242c3f] space-y-3">
              <h4 className="font-bold text-xs text-white">Customer Statement</h4>
              <p className="text-xs text-[#fefce8] leading-relaxed italic bg-[#161a26] p-3 rounded-lg border border-[#242c3f]">
                "{rma.return_reason}"
              </p>

              <div className="pt-2 border-t border-[#242c3f] text-xs font-mono text-[#94a3b8] space-y-1">
                <div>SKU: {rma.item_sku}</div>
                <div>Condition: Defective / Wrong Size</div>
                <div>Disposition: Return to Warehouse for Restock</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 bg-[#06070a] rounded-xl border border-[#242c3f] text-center text-xs text-[#94a3b8]">
            No damage photo required for this standard return category.
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-[#242c3f]">
          <button
            onClick={() => onRejectRma(rma.id)}
            className="px-4 py-2 bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-[#ef4444] text-xs font-bold rounded-xl border border-[#ef4444]/40 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <XCircle className="w-4 h-4" />
            <span>Reject RMA Request</span>
          </button>

          <div className="flex items-center gap-3">
            {rma.status === 'pending_review' && (
              <button
                onClick={() => onApproveAndIssueLabel(rma.id)}
                className="px-5 py-2.5 bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-amber-950/40 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Buy USPS/UPS Return Label</span>
              </button>
            )}

            {rma.status === 'in_transit' && (
              <button
                onClick={() => onExecuteRefund(rma.id)}
                className="px-5 py-2.5 bg-[#10b981] hover:bg-[#059669] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Scan Received & Execute Shopify Refund</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
