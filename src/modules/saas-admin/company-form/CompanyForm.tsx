"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Form, Input, Select, Upload, Button, Card, message } from "antd";
import { Upload as UploadIcon, ArrowLeft } from "lucide-react";
import type { UploadFile, UploadProps } from "antd";
import type { CompanyFormData } from "@/types/saas-admin.types";

const { Option } = Select;

const PLAN_OPTIONS = [
  { value: "free", label: "Free" },
  { value: "starter", label: "Starter" },
  { value: "professional", label: "Professional" },
  { value: "enterprise", label: "Enterprise" },
];

const COUNTRY_OPTIONS = [
  { value: "US", label: "United States" },
  { value: "UK", label: "United Kingdom" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "JP", label: "Japan" },
  { value: "IN", label: "India" },
  { value: "BR", label: "Brazil" },
  { value: "NG", label: "Nigeria" },
];

interface CompanyFormProps {
  companyId?: string;
}

export function CompanyForm({ companyId }: CompanyFormProps) {
  const router = useRouter();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isEditMode = !!companyId;

  useEffect(() => {
    if (isEditMode) {
      setLoading(true);
      setTimeout(() => {
        form.setFieldsValue({
          name: "Acme Corp",
          email: "admin@acme.com",
          phone: "+1234567890",
          website: "https://acme.com",
          country: "US",
          address: "123 Main St, New York, NY 10001",
          planId: "professional",
        });
        setPreviewUrl(null);
        setLoading(false);
      }, 500);
    }
  }, [companyId, isEditMode, form]);

  const handleUploadChange: UploadProps["onChange"] = useCallback(
    ({ fileList: newFileList }) => {
      setFileList(newFileList);
      if (newFileList.length > 0 && newFileList[0].thumbUrl) {
        setPreviewUrl(newFileList[0].thumbUrl);
      } else {
        setPreviewUrl(null);
      }
    },
    [],
  );

  const handleBeforeUpload = useCallback((file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files.");
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error("Image must be smaller than 2MB.");
      return false;
    }
    return false;
  }, []);

  const handleSubmit = async (values: Omit<CompanyFormData, "logo">) => {
    setLoading(true);
    try {
      const formData: CompanyFormData = {
        ...values,
        logo: fileList.length > 0 ? fileList[0].url || null : null,
      };
      console.log("Submitting:", formData);
      message.success(
        isEditMode
          ? "Company updated successfully"
          : "Company created successfully",
      );
      router.push("/saas-admin/companies");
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
    <div className="mx-auto p-6">
      <Card
        title={isEditMode ? "Edit Company" : "Add New Company"}
        className="shadow-sm"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark="optional"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Form.Item
              name="name"
              label="Company Name"
              rules={[
                { required: true, message: "Please enter the company name" },
              ]}
            >
              <Input placeholder="Enter company name" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Please enter an email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input placeholder="company@example.com" />
            </Form.Item>

            <Form.Item name="phone" label="Phone">
              <Input placeholder="+1 234 567 8900" />
            </Form.Item>

            <Form.Item name="website" label="Website">
              <Input placeholder="https://example.com" />
            </Form.Item>

            <Form.Item name="country" label="Country">
              <Select placeholder="Select country" allowClear>
                {COUNTRY_OPTIONS.map((c) => (
                  <Option key={c.value} value={c.value}>
                    {c.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="planId"
              label="Plan"
              rules={[{ required: true, message: "Please select a plan" }]}
            >
              <Select placeholder="Select plan">
                {PLAN_OPTIONS.map((p) => (
                  <Option key={p.value} value={p.value}>
                    {p.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>

          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: "Please enter the address" }]}
          >
            <Input placeholder="Enter full address" />
          </Form.Item>

          <Form.Item label="Company Logo">
            <div className="flex items-start gap-4">
              <Upload
                listType="picture-card"
                fileList={fileList}
                onChange={handleUploadChange}
                beforeUpload={handleBeforeUpload}
                maxCount={1}
                accept="image/*"
              >
                {fileList.length < 1 && (
                  <div className="flex flex-col items-center gap-1">
                    <UploadIcon className="h-6 w-6 text-gray-400" />
                    <span className="text-xs text-gray-500">Upload logo</span>
                  </div>
                )}
              </Upload>

              {previewUrl && (
                <div className="flex-shrink-0">
                  <p className="mb-2 text-xs text-gray-500">Preview</p>
                  <img
                    src={previewUrl}
                    alt="Logo preview"
                    className="h-24 w-24 rounded-lg border border-gray-200 object-cover"
                  />
                </div>
              )}
            </div>
          </Form.Item>

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <Button onClick={handleCancel} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isEditMode ? "Update Company" : "Create Company"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}

export default CompanyForm;
