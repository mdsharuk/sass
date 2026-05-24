"use client";

import React from "react";
import { Spin } from "antd";

interface AppLoaderProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

const indicator = (
  <span className="m4-loader-mark" aria-hidden="true">
    <span />
    <span />
    <span />
  </span>
);

export function AppLoader({
  label = "Loading...",
  fullScreen = false,
  className = "",
}: AppLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`m4-loader ${fullScreen ? "m4-loader--fullscreen" : ""} ${className}`}
    >
      <div className="m4-loader__panel">
        <Spin indicator={indicator} />
        <p className="m4-loader__label">{label}</p>
      </div>
    </div>
  );
}
