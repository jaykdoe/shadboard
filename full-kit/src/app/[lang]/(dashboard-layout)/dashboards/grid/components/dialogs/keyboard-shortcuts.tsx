import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Keyboard } from "lucide-react";

interface ShortcutRowProps {
  keys: string[];
  description: string;
}

function ShortcutRow({ keys, description }: ShortcutRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-muted-foreground">{description}</span>
      <div className="flex gap-1">
        {keys.map((key, index) => (
          <React.Fragment key={key}>
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              {key}
            </kbd>
            {index < keys.length - 1 && (
              <span className="text-xs text-muted-foreground">+</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function KeyboardShortcutsDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Keyboard className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
          <DialogDescription>
            Available keyboard shortcuts for the folder system
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <h4 className="font-medium">General</h4>
            <div className="space-y-1">
              <ShortcutRow keys={["F2"]} description="Rename selected item" />
              <ShortcutRow keys={["Delete"]} description="Delete selected item" />
              <ShortcutRow keys={["Space"]} description="Expand/collapse folder" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">Folders</h4>
            <div className="space-y-1">
              <ShortcutRow keys={["Ctrl", "N"]} description="New folder" />
              <ShortcutRow keys={["Ctrl", "B"]} description="New bookmark" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">Bookmarks</h4>
            <div className="space-y-1">
              <ShortcutRow keys={["Enter"]} description="Open URL" />
              <ShortcutRow keys={["Ctrl", "C"]} description="Copy URL" />
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">Navigation</h4>
            <div className="space-y-1">
              <ShortcutRow keys={["↑"]} description="Select item above" />
              <ShortcutRow keys={["↓"]} description="Select item below" />
              <ShortcutRow keys={["←"]} description="Collapse folder" />
              <ShortcutRow keys={["→"]} description="Expand folder" />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
} 