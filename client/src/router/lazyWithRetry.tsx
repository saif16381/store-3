import React, { Suspense, ComponentType } from "react";

interface LazyWithRetryOptions {
  retries?: number;
  fallback?: React.ReactNode;
}

export function lazyWithRetry<T extends ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>,
  options: LazyWithRetryOptions = {}
) {
  const { retries = 3, fallback = null } = options;

  return React.lazy(async () => {
    let count = 0;
    while (count < retries) {
      try {
        return await componentImport();
      } catch (error) {
        count++;
        if (count >= retries) {
          throw error;
        }
        // Wait a bit before retrying
        await new Promise((resolve) => setTimeout(resolve, 1000 * count));
      }
    }
    throw new Error("Failed to load component after multiple retries");
  });
}
