import { describe, expect, it } from "vitest";

import { allItems, parseOutput, stageItems } from "@/components/work/items";
import { projects, toolkit, webProjects } from "@/lib/content";

describe("work gallery data", () => {
  it("marks text between ⟦ ⟧ as typed input", () => {
    expect(parseOutput("Enter ISBN: ⟦978,13⟧\nValid")).toEqual([
      [
        { text: "Enter ISBN: ", typed: false },
        { text: "978,13", typed: true },
      ],
      [{ text: "Valid", typed: false }],
    ]);
  });

  it("lists every project once, with BeautyKart first in the gallery", () => {
    expect(allItems).toHaveLength(webProjects.length + projects.items.length);
    expect(new Set(allItems.map((item) => item.slug)).size).toBe(allItems.length);
    expect(stageItems[0]?.slug).toBe("beautykart");
    expect(stageItems[0]?.type === "web" && stageItems[0].image).toBeTruthy();
  });

  it("links every toolkit item to a project that exists", () => {
    const slugs = new Set(allItems.map((item) => item.slug));
    for (const group of toolkit.groups) {
      for (const item of group.items) {
        if (item.project) expect(slugs.has(item.project), item.name).toBe(true);
      }
    }
  });
});
