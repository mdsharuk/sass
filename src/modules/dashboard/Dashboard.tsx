"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import {
  DashboardRightPanel,
  MobileRightPanel,
  RecentlyVisitedCard,
  UpdateFeedEmpty,
} from "./_components";
import { RECENTLY_VISITED_CARDS } from "./dashboard.constants";

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [favorites, setFavorites] = useState(
    new Set(
      RECENTLY_VISITED_CARDS.filter((c) => c.isFavorite).map((c) => c.id),
    ),
  );
  const [recentCards, setRecentCards] = useState(RECENTLY_VISITED_CARDS);

  const handleFavoriteToggle = (id: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);

    // Update card state
    setRecentCards(
      recentCards.map((card) =>
        card.id === id ? { ...card, isFavorite: !card.isFavorite } : card,
      ),
    );
  };

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen flex-col bg-white">
      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden bg-gray-50">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={handleMenuToggle}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl">
            {/* Recently Visited Section */}
            <section>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Recently visited
                </h2>
                <button className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-semibold transition-colors">
                  Show all
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Cards Grid - Responsive */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentCards.map((card) => (
                  <RecentlyVisitedCard
                    key={card.id}
                    {...card}
                    isFavorite={favorites.has(card.id)}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                ))}
              </div>
            </section>

            {/* Update Feed Section */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Update feed (Inbox)
                </h2>
                <span className="inline-flex items-center justify-center h-6 w-6 bg-blue-100 text-blue-600 text-xs font-bold rounded-full">
                  1
                </span>
              </div>

              {/* Empty State */}
              <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
                <UpdateFeedEmpty />
              </div>
            </section>
          </div>
        </main>

        {/* Desktop Right Panel */}
        <div className="hidden lg:block lg:w-80 lg:border-l lg:border-gray-200 lg:bg-white lg:overflow-y-auto lg:shadow-sm">
          <DashboardRightPanel />
        </div>
      </div>

      {/* Mobile Right Panel */}
      <MobileRightPanel
        isOpen={rightPanelOpen}
        onClose={() => setRightPanelOpen(false)}
      />
    </div>
  );
}
