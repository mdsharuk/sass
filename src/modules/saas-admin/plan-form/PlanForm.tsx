"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Button,
  Card,
  Checkbox,
  Row,
  Col,
  message,
} from "antd";
import { ArrowLeft, Save } from "lucide-react";
import type { PlanFormData, PlanFeature } from "@/types/saas-admin.types";

const { Option } = Select;

const MODULES = [
  { id: "user-management", name: "User Management" },
  { id: "company-management", name: "Company Management" },
  { id: "branch-management", name: "Branch Management" },
  { id: "reports", name: "Reports" },
  { id: "support-tickets", name: "Support Tickets" },
  { id: "announcements", name: "Announcements" },
  { id: "billing", name: "Billing" },
  { id: "api-access", name: "API Access" },
];

const CURRENCY_OPTIONS = [
  { value: "USD", label: "USD" },
  { value: "EUR", label: "EUR" },
  { value: "GBP", label: "GBP" },
];

const BILLING_CYCLE_OPTIONS = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

interface PlanFormProps {
  planId?: string;
}

export function PlanForm({ planId }: PlanFormProps) {
  const router = useRouter();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const isEditMode = !!planId;

  useEffect(() => {
    if (isEditMode) {
      setLoading(true);
      setTimeout(() => {
        form.setFieldsValue({
          name: "Professional",
          price: 49.99,
          currency: "USD",
          billingCycle: "monthly",
          maxUsers: 50,
          maxBranches: 10,
          status: true,
          features: ["user-management", "company-management", "branch-management", "reports"],
        });
        setLoading(false);
      }, 500);
    }
  }, [planId, isEditMode, form]);

  const buildFeatures = useCallback((enabledModuleIds: string[]): PlanFeature[] => {
    return MODULES.map((m) => ({
      moduleId: m.id,
      moduleName: m.name,
      enabled: enabledModuleIds.includes(m.id),
    }));
  }, []);

  const handleSubmit = async (values: Record<string, unknown>) => {
    setLoading(true);
    try {
      const formData: PlanFormData = {
        name: values.name as string,
        price: values.price as number,
        currency: values.currency as string,
        billingCycle: values.billingCycle as "monthly" | "yearly",
        maxUsers: values.maxUsers as number,
        maxBranches: values.maxBranches as number,
        status: (values.status as boolean) ? "active" : "inactive",
        features: buildFeatures(values.features as string[]),
      };
      console.log("Submitting:", formData);
      message.success(isEditMode ? "Plan updated successfully" : "Plan created successfully");
      router.push("/saas-admin/plans");
    } catch {
      message.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <button
        onClick={handleCancel}
        className="mb-6 flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <Card
        title={isEditMode ? "Edit Plan" : "Add New Plan"}
        className="shadow-sm"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark="optional"
          initialValues={{
            currency: "USD",
            billingCycle: "monthly",
            status: true,
          }}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Form.Item
              name="name"
              label="Plan Name"
              rules={[{ required: true, message: "Please enter the plan name" }]}
            >
              <Input placeholder="Enter plan name" />
            </Form.Item>

            <Form.Item
              name="price"
              label="Price"
              rules={[{ required: true, message: "Please enter the price" }]}
            >
              <InputNumber
                className="w-full"
                min={0}
                precision={2}
                prefix="$"
                placeholder="0.00"
              />
            </Form.Item>

            <Form.Item name="currency" label="Currency">
              <Select placeholder="Select currency">
                {CURRENCY_OPTIONS.map((c) => (
                  <Option key={c.value} value={c.value}>
                    {c.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="billingCycle" label="Billing Cycle">
              <Select placeholder="Select billing cycle">
                {BILLING_CYCLE_OPTIONS.map((b) => (
                  <Option key={b.value} value={b.value}>
                    {b.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="maxUsers" label="Max Users">
              <InputNumber className="w-full" min={1} placeholder="Enter max users" />
            </Form.Item>

            <Form.Item name="maxBranches" label="Max Branches">
              <InputNumber className="w-full" min={1} placeholder="Enter max branches" />
            </Form.Item>
          </div>

          <Form.Item name="status" label="Status" valuePropName="checked">
            <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
          </Form.Item>

          <div className="border-t border-gray-100 pt-4">
            <h3 className="mb-3 text-sm font-medium text-gray-700">Feature Toggles</h3>
            <Form.Item name="features" noStyle>
              <Checkbox.Group className="w-full">
                <Row gutter={[16, 12]}>
                  {MODULES.map((m) => (
                    <Col key={m.id} xs={12} sm={8} md={6}>
                      <Checkbox value={m.id}>{m.name}</Checkbox>
                    </Col>
                  ))}
                </Row>
              </Checkbox.Group>
            </Form.Item>
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <Button onClick={handleCancel} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<Save className="h-4 w-4" />}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isEditMode ? "Update Plan" : "Create Plan"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}

export default PlanForm;
