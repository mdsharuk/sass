"use client";

import React, { useState } from "react";
import { Modal, Select, Input, Button, Alert } from "antd";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { CompanyStatusChange } from "@/types/saas-admin.types";

interface CompanyStatusProps {
  isOpen: boolean;
  companyName: string;
  companyId: string;
  currentStatus: string;
  onSave: (data: CompanyStatusChange) => void;
  onCancel: () => void;
}

export const CompanyStatus: React.FC<CompanyStatusProps> = ({
  isOpen,
  companyName,
  companyId,
  currentStatus,
  onSave,
  onCancel,
}) => {
  const [targetStatus, setTargetStatus] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "suspended", label: "Suspended" },
    { value: "expired", label: "Expired" },
  ];

  const handleSubmit = () => {
    if (!targetStatus || !reason.trim()) return;
    setIsSubmitting(true);
    onSave({
      companyId,
      status: targetStatus,
      reason: reason.trim(),
    });
    setIsSubmitting(false);
    setTargetStatus("");
    setReason("");
  };

  const handleCancel = () => {
    setTargetStatus("");
    setReason("");
    onCancel();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-600";
      case "suspended":
        return "text-yellow-600";
      case "expired":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="text-green-600" />;
      case "suspended":
        return <AlertTriangle className="text-yellow-600" />;
      case "expired":
        return <XCircle className="text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <Modal
      title="Change Company Status"
      open={isOpen}
      onCancel={handleCancel}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          onClick={handleSubmit}
          disabled={!targetStatus || !reason.trim()}
          loading={isSubmitting}
        >
          Confirm Status Change
        </Button>,
      ]}
    >
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Company Name</p>
          <p className="text-sm text-gray-900">{companyName}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Current Status</p>
          <div className="flex items-center gap-2">
            {getStatusIcon(currentStatus)}
            <span className={`text-sm capitalize ${getStatusColor(currentStatus)}`}>
              {currentStatus}
            </span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">New Status</p>
          <Select
            className="w-full"
            placeholder="Select new status"
            options={statusOptions}
            value={targetStatus || undefined}
            onChange={(value) => setTargetStatus(value)}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">Reason for Change</p>
          <Input.TextArea
            placeholder="Enter reason for status change..."
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>

        {targetStatus && (
          <Alert
            message={
              <span>
                Changing status of <strong>{companyName}</strong> to{" "}
                <strong className="capitalize">{targetStatus}</strong>
              </span>
            }
            type="warning"
            showIcon
          />
        )}
      </div>
    </Modal>
  );
};

export default CompanyStatus;