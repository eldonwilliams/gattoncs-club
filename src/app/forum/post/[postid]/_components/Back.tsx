"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";

export default function Back() {
  const router = useRouter();

  return (
    <Button
      variant="none"
      className="max-w-max pl-2 text-gray-400"
      onClick={() => router.back()}
    >
      <ChevronLeft className="h-5 w-5 text-gray-400" /> Back
    </Button>
  );
}
