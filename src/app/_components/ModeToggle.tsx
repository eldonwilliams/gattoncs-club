"use client";

import * as React from "react";
import { Moon, Sun, Dot } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";

export function ModeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
        >
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          className="flex flex-row justify-between"
          onClick={() => setTheme("light")}
        >
          Light{" "}
          {theme === "light" && (
            <Dot
              size="20"
              color="gray"
            />
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex flex-row justify-between"
          onClick={() => setTheme("dark")}
        >
          Dark{" "}
          {theme === "dark" && (
            <Dot
              size="20"
              color="gray"
            />
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex flex-row justify-between"
          onClick={() => setTheme("system")}
        >
          System{" "}
          {theme === "system" && (
            <Dot
              size="20"
              color="gray"
            />
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
