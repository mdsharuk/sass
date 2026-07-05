"use client";

import React, { useState } from "react";
import { Tabs, Form, Input, Select, Switch, Button, Card, message, Space, Typography } from "antd";
import { Settings, Mail, MessageSquare, CreditCard, Save } from "lucide-react";

const { Title, Text } = Typography;

const timezones = [
  { label: "UTC", value: "UTC" },
  { label: "America/New_York", value: "America/New_York" },
  { label: "America/Chicago", value: "America/Chicago" },
  { label: "America/Denver", value: "America/Denver" },
  { label: "America/Los_Angeles", value: "America/Los_Angeles" },
  { label: "Europe/London", value: "Europe/London" },
  { label: "Europe/Paris", value: "Europe/Paris" },
  { label: "Asia/Tokyo", value: "Asia/Tokyo" },
  { label: "Asia/Shanghai", value: "Asia/Shanghai" },
  { label: "Asia/Kolkata", value: "Asia/Kolkata" },
  { label: "Australia/Sydney", value: "Australia/Sydney" },
];

const currencies = [
  { label: "USD", value: "USD" },
  { label: "EUR", value: "EUR" },
  { label: "GBP", value: "GBP" },
  { label: "INR", value: "INR" },
  { label: "JPY", value: "JPY" },
  { label: "AUD", value: "AUD" },
  { label: "CAD", value: "CAD" },
];

const smsProviders = [
  { label: "Twilio", value: "twilio" },
  { label: "AWS SNS", value: "aws_sns" },
  { label: "Vonage", value: "vonage" },
];

const paymentProviders = [
  { label: "Stripe", value: "stripe" },
  { label: "PayPal", value: "paypal" },
  { label: "Razorpay", value: "razorpay" },
];

function SystemSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [generalForm] = Form.useForm();
  const [emailForm] = Form.useForm();
  const [smsForm] = Form.useForm();
  const [paymentForm] = Form.useForm();

  const handleSave = async (formName: string) => {
    let form;
    switch (formName) {
      case "general":
        form = generalForm;
        break;
      case "email":
        form = emailForm;
        break;
      case "sms":
        form = smsForm;
        break;
      case "payment":
        form = paymentForm;
        break;
      default:
        return;
    }
    try {
      await form.validateFields();
      message.success(`${formName.charAt(0).toUpperCase() + formName.slice(1)} settings saved successfully`);
    } catch {
      message.error("Please fill in all required fields");
    }
  };

  const generalTab = (
    <Form form={generalForm} layout="vertical" initialValues={{
      platformName: "",
      supportEmail: "",
      timezone: "UTC",
      currency: "USD",
      maintenanceMode: false,
    }}>
      <Card>
        <Form.Item label="Platform Name" name="platformName" rules={[{ required: true, message: "Please enter platform name" }]}>
          <Input placeholder="Enter platform name" />
        </Form.Item>
        <Form.Item label="Support Email" name="supportEmail" rules={[{ required: true, message: "Please enter support email" }, { type: "email", message: "Please enter a valid email" }]}>
          <Input placeholder="support@example.com" />
        </Form.Item>
        <Form.Item label="Default Timezone" name="timezone">
          <Select options={timezones} placeholder="Select timezone" />
        </Form.Item>
        <Form.Item label="Default Currency" name="currency">
          <Select options={currencies} placeholder="Select currency" />
        </Form.Item>
        <Form.Item label="Maintenance Mode" name="maintenanceMode" valuePropName="checked">
          <Switch checkedChildren="On" unCheckedChildren="Off" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" icon={<Save size={16} />} onClick={() => handleSave("general")}>
            Save
          </Button>
        </Form.Item>
      </Card>
    </Form>
  );

  const emailTab = (
    <Form form={emailForm} layout="vertical" initialValues={{
      smtpHost: "",
      smtpPort: "587",
      smtpUser: "",
      smtpPassword: "",
      fromEmail: "",
      fromName: "",
      enableEmail: false,
    }}>
      <Card>
        <Form.Item label="SMTP Host" name="smtpHost" rules={[{ required: true, message: "Please enter SMTP host" }]}>
          <Input placeholder="smtp.example.com" />
        </Form.Item>
        <Form.Item label="SMTP Port" name="smtpPort" rules={[{ required: true, message: "Please enter SMTP port" }]}>
          <Input placeholder="587" />
        </Form.Item>
        <Form.Item label="SMTP User" name="smtpUser" rules={[{ required: true, message: "Please enter SMTP user" }]}>
          <Input placeholder="username" />
        </Form.Item>
        <Form.Item label="SMTP Password" name="smtpPassword" rules={[{ required: true, message: "Please enter SMTP password" }]}>
          <Input.Password placeholder="password" />
        </Form.Item>
        <Form.Item label="From Email" name="fromEmail" rules={[{ required: true, message: "Please enter from email" }, { type: "email", message: "Please enter a valid email" }]}>
          <Input placeholder="noreply@example.com" />
        </Form.Item>
        <Form.Item label="From Name" name="fromName" rules={[{ required: true, message: "Please enter from name" }]}>
          <Input placeholder="Your Platform" />
        </Form.Item>
        <Form.Item label="Enable Email" name="enableEmail" valuePropName="checked">
          <Switch checkedChildren="On" unCheckedChildren="Off" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" icon={<Save size={16} />} onClick={() => handleSave("email")}>
            Save
          </Button>
        </Form.Item>
      </Card>
    </Form>
  );

  const smsTab = (
    <Form form={smsForm} layout="vertical" initialValues={{
      provider: "twilio",
      apiKey: "",
      senderId: "",
      enableSms: false,
    }}>
      <Card>
        <Form.Item label="Provider" name="provider">
          <Select options={smsProviders} placeholder="Select provider" />
        </Form.Item>
        <Form.Item label="API Key" name="apiKey" rules={[{ required: true, message: "Please enter API key" }]}>
          <Input placeholder="Enter API key" />
        </Form.Item>
        <Form.Item label="Sender ID" name="senderId" rules={[{ required: true, message: "Please enter sender ID" }]}>
          <Input placeholder="Enter sender ID" />
        </Form.Item>
        <Form.Item label="Enable SMS" name="enableSms" valuePropName="checked">
          <Switch checkedChildren="On" unCheckedChildren="Off" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" icon={<Save size={16} />} onClick={() => handleSave("sms")}>
            Save
          </Button>
        </Form.Item>
      </Card>
    </Form>
  );

  const paymentTab = (
    <Form form={paymentForm} layout="vertical" initialValues={{
      provider: "stripe",
      apiKey: "",
      secretKey: "",
      webhookUrl: "",
      testMode: true,
      enableGateway: false,
    }}>
      <Card>
        <Form.Item label="Provider" name="provider">
          <Select options={paymentProviders} placeholder="Select provider" />
        </Form.Item>
        <Form.Item label="API Key" name="apiKey" rules={[{ required: true, message: "Please enter API key" }]}>
          <Input placeholder="Enter API key" />
        </Form.Item>
        <Form.Item label="Secret Key" name="secretKey" rules={[{ required: true, message: "Please enter secret key" }]}>
          <Input.Password placeholder="Enter secret key" />
        </Form.Item>
        <Form.Item label="Webhook URL" name="webhookUrl">
          <Input placeholder="https://your-domain.com/webhooks" />
        </Form.Item>
        <Form.Item label="Test Mode" name="testMode" valuePropName="checked">
          <Switch checkedChildren="On" unCheckedChildren="Off" />
        </Form.Item>
        <Form.Item label="Enable Gateway" name="enableGateway" valuePropName="checked">
          <Switch checkedChildren="On" unCheckedChildren="Off" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" icon={<Save size={16} />} onClick={() => handleSave("payment")}>
            Save
          </Button>
        </Form.Item>
      </Card>
    </Form>
  );

  const tabItems = [
    {
      key: "general",
      label: (
        <span>
          <Settings size={16} className="mr-1" />
          General
        </span>
      ),
      children: generalTab,
    },
    {
      key: "email",
      label: (
        <span>
          <Mail size={16} className="mr-1" />
          Email
        </span>
      ),
      children: emailTab,
    },
    {
      key: "sms",
      label: (
        <span>
          <MessageSquare size={16} className="mr-1" />
          SMS
        </span>
      ),
      children: smsTab,
    },
    {
      key: "payment",
      label: (
        <span>
          <CreditCard size={16} className="mr-1" />
          Payment Gateway
        </span>
      ),
      children: paymentTab,
    },
  ];

  return (
    <div className="p-6">
      <Space direction="vertical" size="large" className="w-full">
        <div>
          <Title level={3} className="!mb-1">
            <Settings size={24} className="mr-2" />
            System Settings
          </Title>
          <Text type="secondary">Configure platform settings</Text>
        </div>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          size="large"
        />
      </Space>
    </div>
  );
}

export { SystemSettings };
export default SystemSettings;
