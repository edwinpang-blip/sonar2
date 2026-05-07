"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { useSonarStore } from "@/lib/store";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "./ui/toaster";

export function ResetDemoButton() {
  const [open, setOpen] = useState(false);
  const resetDemo = useSonarStore((s) => s.resetDemo);
  const router = useRouter();

  const handleConfirm = () => {
    resetDemo();
    setOpen(false);
    toast("Demo reset", {
      description: "Saved companies, intros, and filters cleared.",
      variant: "success",
    });
    router.push("/");
  };

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Reset Demo
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset the demo?</DialogTitle>
            <DialogDescription>
              This clears saved companies, intro requests, and filters. The page
              will return to its initial state.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirm}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Demo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
