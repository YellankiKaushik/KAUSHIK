export type SharedProviderBudget = {
  // Atomically consume one slot using the store's clock. Every deployment sharing
  // this provider key must use the same namespace and policy. Never refund a slot
  // after a timeout or provider failure, because the request may have been billed.
  consume: (
    policy: Readonly<{ namespace: string; limit: number; windowMs: number }>,
    signal: AbortSignal,
  ) => Promise<boolean>;
};

const policy = Object.freeze({ namespace: "kaushik-portfolio-provider-v1", limit: 20, windowMs: 60_000 });
const admissionTimeoutMs = 300;

export async function admitProvider(store: SharedProviderBudget) {
  const controller = new AbortController();
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    const deadline = new Promise<false>(resolve => {
      timeout = setTimeout(() => {
        controller.abort();
        resolve(false);
      }, admissionTimeoutMs);
    });
    const admitted = await Promise.race([deadline, store.consume(policy, controller.signal)]);
    return admitted === true && !controller.signal.aborted;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

const metrics = [
  "accepted", "invalid", "ingress_limited", "provider_disabled", "instance_limited",
  "shared_budget_denied", "provider_admitted", "provider_failed", "invalid_selection",
  "fallback", "selected", "under_100ms", "under_1s", "at_least_1s",
] as const;

export function createChatCounters() {
  const counts = Object.fromEntries(metrics.map(metric => [metric, 0])) as Record<(typeof metrics)[number], number>;
  return {
    count(metric: keyof typeof counts) {
      counts[metric] = Math.min(counts[metric] + 1, Number.MAX_SAFE_INTEGER);
    },
    snapshot: () => ({ ...counts }),
  };
}
