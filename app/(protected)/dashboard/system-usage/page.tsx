"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Row, Col, Statistic, Progress } from "antd";

export default function SystemUsagePage() {
  return (
    <>
      <Breadcrumb />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">System Usage</h1>
        <Row gutter={16}>
          <Col span={6}><Card><Statistic title="Total Users" value={2847} /></Card></Col>
          <Col span={6}><Card><Statistic title="Active Sessions" value={423} /></Card></Col>
          <Col span={6}><Card><Statistic title="API Requests Today" value={125400} /></Card></Col>
          <Col span={6}><Card><Statistic title="Storage Used" value="2.4 TB" /></Card></Col>
        </Row>
        <Card title="Storage Usage by Company">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1"><span>Global Education Ltd</span><span>450 GB / 500 GB</span></div>
              <Progress percent={90} status="exception" />
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>Study Abroad BD</span><span>180 GB / 300 GB</span></div>
              <Progress percent={60} />
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>Prime Counselling</span><span>320 GB / 500 GB</span></div>
              <Progress percent={64} />
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
