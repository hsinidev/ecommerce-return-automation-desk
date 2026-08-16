import React from 'react';
import { Database, Cpu, CheckCircle2, Truck } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-7 bg-[#0e1017] border-t border-[#242c3f] px-4 flex items-center justify-between text-[11px] font-mono text-[#94a3b8] shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[#10b981]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Amber Logistics Return Desk Active</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#242c3f]" />
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span>rusqlite: returns_desk.db (WAL)</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#242c3f]" />
        <div className="flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>EasyPost / ShipStation: Connected</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span>Memory: 44.5 MB</span>
        <div className="w-[1px] h-3.5 bg-[#242c3f]" />
        <span className="text-[#f59e0b]">Tauri v2 Native Desktop Host</span>
      </div>
    </footer>
  );
};
