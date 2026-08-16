import React from 'react';
import { Package, Truck, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { RmaItem } from '../types/ipc';

interface LeftRmaStreamProps {
  requests: RmaItem[];
  selectedRmaId: string;
  onSelectRma: (id: string) => void;
}

export const LeftRmaStream: React.FC<LeftRmaStreamProps> = ({
  requests,
  selectedRmaId,
  onSelectRma,
}) => {
  const getStatusBadge = (status: RmaItem['status']) => {
    switch (status) {
      case 'label_issued':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/30">Label Issued</span>;
      case 'in_transit':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#eab308]/20 text-[#eab308] border border-[#eab308]/30">In Transit</span>;
      case 'refunded':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30">Refunded</span>;
      case 'rejected':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30">Rejected</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#d97706]/20 text-[#f59e0b] border border-[#d97706]/30">Pending Review</span>;
    }
  };

  return (
    <div className="w-[440px] bg-[#0e1017] border-r border-[#242c3f] flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#242c3f] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-[#f59e0b]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Inbound Return Requests</h2>
        </div>
        <span className="text-xs font-mono text-[#94a3b8]">{requests.length} RMAs</span>
      </div>

      {/* RMA Requests List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {requests.map((rma) => {
          const isSelected = rma.id === selectedRmaId;

          return (
            <div
              key={rma.id}
              onClick={() => onSelectRma(rma.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                isSelected
                  ? 'bg-[#161a26] border-[#d97706] shadow-lg shadow-amber-950/40 translate-x-1'
                  : 'bg-[#161a26]/60 hover:bg-[#161a26] border-[#242c3f]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-white">{rma.id}</span>
                    <span className="text-[11px] font-mono text-[#94a3b8]">({rma.order_number})</span>
                  </div>
                  <h3 className="font-bold text-white text-xs leading-snug mt-1 max-w-[220px]">
                    {rma.customer_name}
                  </h3>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-[#10b981]">
                    ${rma.refund_amount.toFixed(2)}
                  </div>
                  {getStatusBadge(rma.status)}
                </div>
              </div>

              {/* Item Title & Reason */}
              <div className="bg-[#06070a] p-2.5 rounded-lg border border-[#242c3f] text-xs font-mono space-y-1">
                <div className="text-white truncate font-medium">{rma.item_title}</div>
                <div className="text-[11px] text-[#f59e0b] truncate">Reason: {rma.return_reason}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
