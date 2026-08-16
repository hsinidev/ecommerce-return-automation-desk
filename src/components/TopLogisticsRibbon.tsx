import React from 'react';
import { PackageOpen, Zap, Download, Sliders, Truck, RotateCcw, DollarSign, CheckCircle2 } from 'lucide-react';

interface TopLogisticsRibbonProps {
  pendingCount: number;
  inTransitCount: number;
  refundedToday: number;
  returnRate: number;
  onAutoApprove: () => void;
  onOpenAISettings: () => void;
}

export const TopLogisticsRibbon: React.FC<TopLogisticsRibbonProps> = ({
  pendingCount,
  inTransitCount,
  refundedToday,
  returnRate,
  onAutoApprove,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0e1017] border-b border-[#242c3f] px-6 flex items-center justify-between shrink-0">
      {/* Left: Terminal Header */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#d97706]/20 border border-[#d97706]/50 flex items-center justify-center text-[#f59e0b]">
          <RotateCcw className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">E-Commerce Return & Label Desk</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#d97706]/20 text-[#f59e0b] border border-[#d97706]/30">
              RMA Hub
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono">
            EasyPost / ShipStation • Automated Prepaid Labels & Shopify Restock
          </p>
        </div>
      </div>

      {/* Center: Reverse Logistics Telemetry */}
      <div className="hidden lg:flex items-center gap-6 bg-[#06070a] px-4 py-2 rounded-lg border border-[#242c3f]">
        <div className="flex items-center gap-2">
          <PackageOpen className="w-4 h-4 text-[#eab308]" />
          <span className="text-xs text-[#94a3b8]">Pending RMAs:</span>
          <span className="text-xs font-mono font-bold text-white">{pendingCount}</span>
        </div>
        <div className="w-[1px] h-4 bg-[#242c3f]" />
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-[#38bdf8]" />
          <span className="text-xs text-[#94a3b8]">In Transit:</span>
          <span className="text-xs font-mono font-bold text-white">{inTransitCount}</span>
        </div>
        <div className="w-[1px] h-4 bg-[#242c3f]" />
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-[#10b981]" />
          <span className="text-xs text-[#94a3b8]">Refunded Today:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">
            ${refundedToday.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onAutoApprove}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-semibold rounded-lg shadow-lg shadow-amber-950/30 transition-all cursor-pointer active:scale-95"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Auto-Approve & Buy Labels</span>
        </button>

        <button
          onClick={() => alert('Exported RMA Logistics Summary CSV.')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#161a26] hover:bg-[#242c3f] text-[#94a3b8] hover:text-white text-xs font-medium rounded-lg border border-[#242c3f] transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Manifest</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#161a26] hover:bg-[#242c3f] text-[#f59e0b] rounded-lg border border-[#242c3f] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
