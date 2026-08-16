import { useState, useEffect } from 'react';
import { TopLogisticsRibbon } from './components/TopLogisticsRibbon';
import { LeftRmaStream } from './components/LeftRmaStream';
import { CenterInspectionStudio } from './components/CenterInspectionStudio';
import { RightPrepaidLabelVault } from './components/RightPrepaidLabelVault';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { ReturnsOverviewData, RmaItem } from './types/ipc';
import {
  fetchReturnsData,
  updateRmaDecision,
  autoApproveReturns,
  INITIAL_RETURNS_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<ReturnsOverviewData>(INITIAL_RETURNS_DATA);
  const [selectedRmaId, setSelectedRmaId] = useState<string>(
    INITIAL_RETURNS_DATA.requests[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchReturnsData().then((res) => {
      if (res && res.requests && res.requests.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedRma =
    data.requests.find((r) => r.id === selectedRmaId) || data.requests[0];

  const handleApproveAndIssueLabel = async (rmaId: string) => {
    const fakeTracking = `9400111899562548${Math.floor(100000 + Math.random() * 900000)}`;
    await updateRmaDecision(rmaId, 'label_issued', fakeTracking);
    setData((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === rmaId ? { ...r, status: 'label_issued', carrier_tracking_number: fakeTracking } : r
      ),
    }));
    alert(`RMA ${rmaId} approved. Generated USPS Return Label: ${fakeTracking}`);
  };

  const handleRejectRma = async (rmaId: string) => {
    await updateRmaDecision(rmaId, 'rejected');
    setData((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === rmaId ? { ...r, status: 'rejected' } : r
      ),
    }));
    alert(`RMA ${rmaId} rejected with policy notification sent to customer.`);
  };

  const handleExecuteRefund = async (rmaId: string) => {
    await updateRmaDecision(rmaId, 'refunded');
    setData((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === rmaId ? { ...r, status: 'refunded' } : r
      ),
    }));
    alert(`Refund of $${selectedRma.refund_amount.toFixed(2)} executed on Shopify & item restocked.`);
  };

  const handleAutoApprove = async () => {
    const res = await autoApproveReturns();
    alert(`Auto-approved ${res.approvedCount} standard returns and bought prepaid USPS labels in 1.4s.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#06070a] text-[#fefce8] overflow-hidden select-none">
      {/* Top Logistics Ribbon */}
      <TopLogisticsRibbon
        pendingCount={data.pending_rma_count}
        inTransitCount={data.in_transit_count}
        refundedToday={data.refunded_today_amount}
        returnRate={data.return_rate_percent}
        onAutoApprove={handleAutoApprove}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Inbound RMA Stream */}
        <LeftRmaStream
          requests={data.requests}
          selectedRmaId={selectedRmaId}
          onSelectRma={(id) => setSelectedRmaId(id)}
        />

        {/* Center: Damage Photo Inspection & Approval Studio */}
        <CenterInspectionStudio
          rma={selectedRma}
          onApproveAndIssueLabel={handleApproveAndIssueLabel}
          onRejectRma={handleRejectRma}
          onExecuteRefund={handleExecuteRefund}
        />

        {/* Right: Prepaid Shipping Label & Warehouse Restock */}
        <RightPrepaidLabelVault
          rma={selectedRma}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
