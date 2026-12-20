import { NodeStatus, TreeNode } from "@/types/case";

export function flattenNodes(root: TreeNode): TreeNode[] {
  const result: TreeNode[] = [root];
  if (root.children) {
    for (const child of root.children) {
      result.push(...flattenNodes(child));
    }
  }
  return result;
}

export function findNodeById(root: TreeNode, id: string): TreeNode | null {
  if (root.id === id) return root;
  if (root.children) {
    for (const child of root.children) {
      const found = findNodeById(child, id);
      if (found) return found;
    }
  }
  return null;
}

export function updateNodeById(
  root: TreeNode,
  id: string,
  updater: (node: TreeNode) => TreeNode
): TreeNode {
  if (root.id === id) {
    return updater(root);
  }
  if (!root.children) return root;
  return {
    ...root,
    children: root.children.map((child) => updateNodeById(child, id, updater)),
  };
}

export function addChildNode(
  root: TreeNode,
  parentId: string,
  child: TreeNode
): TreeNode {
  if (root.id === parentId) {
    return {
      ...root,
      isExpanded: true,
      children: [...(root.children ?? []), child],
    };
  }
  if (!root.children) return root;
  return {
    ...root,
    children: root.children.map((c) => addChildNode(c, parentId, child)),
  };
}

export function deleteNodeById(root: TreeNode, targetId: string): TreeNode {
  if (!root.children) return root;
  return {
    ...root,
    children: root.children
      .filter((c) => c.id !== targetId)
      .map((c) => deleteNodeById(c, targetId)),
  };
}

export function getHypothesisNodes(root: TreeNode): TreeNode[] {
  return flattenNodes(root).filter(
    (n) => n.level === 3 || Boolean(n.sqlEvidence)
  );
}

export function computeCaseReadiness(root: TreeNode): {
  score: number;
  totalHypotheses: number;
  resolved: number;
  validated: number;
  disproved: number;
  testing: number;
  allValidated: boolean;
} {
  const hyps = getHypothesisNodes(root);
  if (hyps.length === 0) {
    return {
      score: 25,
      totalHypotheses: 0,
      resolved: 0,
      validated: 0,
      disproved: 0,
      testing: 0,
      allValidated: false,
    };
  }
  const validated = hyps.filter((h) => h.status === "validated").length;
  const disproved = hyps.filter((h) => h.status === "disproved").length;
  const testing = hyps.filter((h) => h.status === "testing").length;
  const priority = hyps.filter((h) => h.status === "priority").length;
  const resolved = validated + disproved;

  const weighted =
    (resolved * 1.0 + testing * 0.45 + priority * 0.2) / hyps.length;
  const score = Math.min(100, Math.round(weighted * 100));

  return {
    score,
    totalHypotheses: hyps.length,
    resolved,
    validated,
    disproved,
    testing,
    allValidated: hyps.length > 0 && resolved === hyps.length,
  };
}

export const STATUS_META: Record<
  NodeStatus,
  { label: string; short: string; badgeClass: string; dotClass: string; borderClass: string }
> = {
  priority: {
    label: "Priority (High Impact)",
    short: "Priority",
    badgeClass:
      "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)] border-transparent",
    dotClass: "bg-[#B06000] dark:bg-[#FFBA49]",
    borderClass: "border-l-4 border-l-[#B06000] dark:border-l-[#FFBA49]",
  },
  testing: {
    label: "In Testing",
    short: "Testing",
    badgeClass:
      "bg-[var(--md-info-container)] text-[var(--md-on-info-container)] border-transparent",
    dotClass: "bg-[#0B57D0] dark:bg-[#A8C7FA]",
    borderClass: "border-l-4 border-l-[#0B57D0] dark:border-l-[#A8C7FA]",
  },
  validated: {
    label: "Validated",
    short: "Proven",
    badgeClass:
      "bg-[var(--md-success-container)] text-[var(--md-on-success-container)] border-transparent",
    dotClass: "bg-[#146C2E] dark:bg-[#6DD58C]",
    borderClass: "border-l-4 border-l-[#146C2E] dark:border-l-[#6DD58C]",
  },
  disproved: {
    label: "Disproved",
    short: "Ruled Out",
    badgeClass:
      "bg-[var(--md-error-container)] text-[var(--md-on-error-container)] border-transparent",
    dotClass: "bg-[#B3261E] dark:bg-[#F2B8B5]",
    borderClass: "border-l-4 border-l-[#B3261E] dark:border-l-[#F2B8B5]",
  },
  unexamined: {
    label: "Unexamined",
    short: "To Check",
    badgeClass:
      "bg-[var(--md-surface-high)] text-[var(--md-on-surface-variant)] border-transparent",
    dotClass: "bg-[var(--md-outline)]",
    borderClass: "border-l-4 border-l-[var(--md-outline-variant)]",
  },
};
