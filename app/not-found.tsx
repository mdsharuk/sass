"use client";

import Link from "next/link";
import { Button, Result } from "antd";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="m4-not-found">
      <section className="m4-not-found__shell">
        <div className="m4-not-found__mark" aria-hidden="true">
          <span>4</span>
          <span>0</span>
          <span>4</span>
        </div>

        <Result
          status="404"
          title="Page not found"
          subTitle="The page you are looking for is unavailable or may have been moved."
          extra={
            <div className="m4-not-found__actions">
              <Link href="/dashboard">
                <Button type="primary" icon={<Home size={16} />}>
                  Dashboard
                </Button>
              </Link>
              <Link href="/">
                <Button icon={<ArrowLeft size={16} />}>Go home</Button>
              </Link>
            </div>
          }
        />
      </section>
    </main>
  );
}
