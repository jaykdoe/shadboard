import { FolderContent, BookmarkContent } from "../../GridItem";

// Helper to deeply clone a tree node
function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Helper to parse DnD-kit IDs
function parseDndId(dndId: string): { type: string, id: string } {
  const [type, ...rest] = dndId.split(":");
  return { type, id: rest.join(":") };
}

// Remove an item from the tree, returning the item and the new tree
function removeItemFromTree(
  node: FolderContent,
  itemId: string
): { item: BookmarkContent | FolderContent | null; tree: FolderContent } {
  const { id: searchId } = parseDndId(itemId);
  let found: BookmarkContent | FolderContent | null = null;
  const newChildren = node.children.reduce<(BookmarkContent | FolderContent)[]>((acc, child) => {
    if ((child as any).id === searchId) {
      found = child;
      return acc;
    }
    if (child.type === "folder") {
      const { item, tree } = removeItemFromTree(child, itemId);
      if (item) {
        found = item;
        acc.push(tree);
        return acc;
      }
    }
    acc.push(child);
    return acc;
  }, []);
  return {
    item: found,
    tree: { ...node, children: newChildren },
  };
}

// Insert an item into a folder by id (deep)
function insertItemIntoFolder(
  node: FolderContent,
  destFolderId: string,
  item: BookmarkContent | FolderContent
): FolderContent {
  const { id: searchId } = parseDndId(destFolderId);
  if ((node as any).id === searchId) {
    return { ...node, children: [...node.children, item] };
  }
  return {
    ...node,
    children: node.children.map((child) =>
      child.type === "folder"
        ? insertItemIntoFolder(child, destFolderId, item)
        : child
    ),
  };
}

// Main move function
export function moveItemInTree(
  root: FolderContent,
  itemId: string,
  destFolderId: string
): FolderContent {
  if (itemId === destFolderId) return root; // Don't move into self
  let cloned = deepClone(root);
  const { item, tree: withoutItem } = removeItemFromTree(cloned, itemId);
  if (!item) {
    console.log("moveItemInTree: item not found", { itemId, destFolderId });
    return root; // Not found
  }
  const result = insertItemIntoFolder(withoutItem, destFolderId, item);
  console.log("moveItemInTree:", { itemId, destFolderId, result });
  return result;
} 