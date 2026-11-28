"use client";

import React from "react";
import { GooeyToaster } from "goey-toast";
import "goey-toast/styles.css";

export function ToastProvider() {
  return (
    <div className="fixed z-[10000] pointer-events-none">
      <GooeyToaster
        position="bottom-right"
        theme="dark"
        preset="snappy"
        bounce={0.2}
        swipeToDismiss
        showProgress={false}
      />
    </div>
  );
}
