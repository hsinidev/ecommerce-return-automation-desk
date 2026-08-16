import React from 'react';
import { Truck, Printer, QrCode, FileText, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { RmaItem } from '../types/ipc';

interface RightPrepaidLabelVaultProps {
  rma: RmaItem;
}

export const RightPrepaidLabelVault: React.FC<RightPrepaidLabelVaultProps> = ({
  rma,
}) => {
  return (
    <div className="w-[380px] bg-[#0e1017] border-l border-[#242c3f] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Prepaid Shipping Label Station */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#f59e0b]">
            <Truck className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Prepaid Return Label</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981]">EasyPost Active</span>
        </div>

        {rma.carrier_tracking_number ? (
          <div className="p-4 bg-[#161a26] border border-[#242c3f] rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#94a3b8]">Carrier:</span>
              <span className="text-white font-bold">USPS Ground Advantage</span>
            </div>

            <div className="bg-[#06070a] p-3 rounded-lg border border-[#242c3f] space-y-1">
              <div className="text-[10px] text-[#94a3b8] uppercase font-mono">Tracking Code</div>
              <div className="text-xs font-mono font-bold text-[#38bdf8] break-all">
                {rma.carrier_tracking_number}
              </div>
            </div>

            {/* Barcode Visualizer */}
            <div className="bg-white p-3 rounded-lg flex flex-col items-center justify-center space-y-1">
              <div className="flex gap-1 h-10 items-center">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className={`bg-black h-full ${i % 3 === 0 ? 'w-1' : i % 5 === 0 ? 'w-1.5' : 'w-0.5'}`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-black font-bold">{rma.id}</span>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#242c3f]">
              <button
                onClick={() => alert(`Printing thermal 4x6 shipping label for ${rma.id}.`)}
                className="flex-1 py-2 bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print 4x6 Label</span>
              </button>

              <button
                onClick={() => alert(`Emailed prepaid PDF return label to ${rma.customer_email}.`)}
                className="p-2 bg-[#06070a] hover:bg-[#242c3f] text-[#38bdf8] rounded-lg border border-[#242c3f] transition-all cursor-pointer"
                title="Email Label to Customer"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 bg-[#161a26] border border-[#242c3f] rounded-xl text-center text-xs text-[#94a3b8]">
            No prepaid return shipping label issued yet. Approve the RMA to generate.
          </div>
        )}
      </div>

      {/* Warehouse Scan & Restock Hub */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Warehouse Intake Protocol</h4>

        <div className="p-4 bg-[#06070a] border border-[#242c3f] rounded-xl text-xs text-[#94a3b8] space-y-2 font-mono">
          <div>1. Scan inbound barcode on parcel</div>
          <div>2. Verify contents match {rma.item_sku}</div>
          <div>3. Trigger 1-click refund to customer card</div>
          <div>4. Automatically increment Shopify stock count</div>
        </div>
      </div>
    </div>
  );
};
