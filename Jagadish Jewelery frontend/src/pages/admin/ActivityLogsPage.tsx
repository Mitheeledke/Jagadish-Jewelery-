import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { History, Search, Clock, Shield } from "lucide-react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { LoadingSpinner } from "../../components/ui/LoadingSpinner";
import { api } from "../../lib/axios";
import { ActivityLog } from "../../types";

export const ActivityLogsPage: React.FC = () => {
  const [filter, setFilter] = useState("");

  const { data: rawLogsData, isLoading } = useQuery<any>({
    queryKey: ["activity-logs"],
    queryFn: async () => {
      const res = await api.get("/activity-logs");
      return res.data;
    },
  });

  const logsList: ActivityLog[] = Array.isArray(rawLogsData)
    ? rawLogsData
    : rawLogsData?.content || rawLogsData?.data || [];

  const filteredLogs = logsList.filter((log) => {
    const detailsText = log.description || log.details || "";
    const adminName = log.performedByName || log.adminName || "";
    const actionName = log.action || "";
    const q = filter.toLowerCase();

    return (
      detailsText.toLowerCase().includes(q) ||
      adminName.toLowerCase().includes(q) ||
      actionName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
          Security & Compliance
        </span>
        <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Activity Audit Logs</h1>
      </div>

      <div className="bg-white border border-gray-200 p-4">
        <div className="relative max-w-md">
          <input
            type="text"
            placeholder="Search activity by keyword, admin name or action..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full bg-[#FAF9F6] border border-gray-300 text-xs pl-8 pr-3 py-2.5 focus:outline-none focus:border-[#D4AF37]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading audit logs..." />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Staff Admin</TableHead>
              <TableHead>Action Type</TableHead>
              <TableHead>Module Entity</TableHead>
              <TableHead>Activity Details</TableHead>
              <TableHead>IP Address</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-mono text-xs text-gray-500 whitespace-nowrap">
                  {new Date(log.createdAt || log.timestamp || Date.now()).toLocaleString()}
                </TableCell>
                <TableCell className="font-bold text-xs text-[#1E1E1E]">
                  {log.performedByName || log.adminName || "System Admin"}
                </TableCell>
                <TableCell>
                  <Badge variant="gold" size="sm">{log.action}</Badge>
                </TableCell>
                <TableCell className="text-xs font-mono">{log.entityType || "SYSTEM"}</TableCell>
                <TableCell className="text-xs text-gray-700">{log.description || log.details}</TableCell>
                <TableCell className="font-mono text-[10px] text-gray-400">{log.ipAddress}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};
