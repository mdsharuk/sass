"use client";

import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { SummaryCard } from "@/types/saas.types";

interface SummaryCardsProps {
  cards: SummaryCard[];
}

export function SummaryCards({ cards }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <span
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${card.bgColor}`}
            >
              {card.icon}
            </span>
            {card.change !== undefined && (
              <span
                className={`flex items-center gap-1 text-xs font-medium ${
                  card.change > 0
                    ? "text-emerald-600"
                    : card.change < 0
                      ? "text-red-500"
                      : "text-gray-500"
                }`}
              >
                {card.change > 0 ? (
                  <TrendingUp size={14} />
                ) : card.change < 0 ? (
                  <TrendingDown size={14} />
                ) : (
                  <Minus size={14} />
                )}
                {Math.abs(card.change)}%
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
          <p className="text-2xl font-bold text-gray-900">
            {card.prefix}
            {typeof card.value === "number"
              ? card.value.toLocaleString()
              : card.value}
            {card.suffix}
          </p>
          {card.changeLabel && (
            <p className="text-xs text-gray-400 mt-1">{card.changeLabel}</p>
          )}
        </div>
      ))}
    </div>
  );
}
