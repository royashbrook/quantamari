import { expect, test, type Locator, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

import { DESKTOP_SEMANTIC_PICKUP_TARGET } from "../../src/lib/game/spawn-policy";

const appPath = "/";
const appVersion = (
  JSON.parse(
    readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
  ) as { version: string }
).version;
const mashStressCatalog = (
  JSON.parse(
    readFileSync(
      new URL("../../src/lib/data/scale-catalog.json", import.meta.url),
      "utf8",
    ),
  ) as Array<{ id: string; curios: Array<{ id: string }> }>
).flatMap((era) =>
  era.curios.map((curio) => ({
    eraId: era.id,
    curioId: `${era.id}/${curio.id}`,
  })),
);
const MAX_VISIBLE_MASH_PIECES = 32;

type PerformanceSnapshot = {
  phases: Record<
    string,
    {
      count: number;
      latest: number;
      p50: number;
      p95: number;
      max: number;
    }
  >;
  runtime: {
    era: number;
    mode: "journey" | "learning";
    picked: number;
    progress: number;
    readyToGrow: boolean;
    radius: number;
    playerScale: number;
    worldScale: number;
    performanceProfile: "standard" | "battery";
    adaptiveQuality: boolean;
    profileSettings: {
      qualityTier: "high" | "balanced" | "battery";
      targetFps: number;
      idleTargetFps: number;
      pixelRatioCap: number;
      antialias: boolean;
      shadows: boolean;
    };
    worldGeneration: number;
    transitionActive: boolean;
    backgroundDepth: {
      reducedMotion: boolean;
      environmentRate: number;
      environmentScale: number;
      environmentYaw: number;
      environmentPitch: number;
      environmentChildren: number;
      nearRate: number;
      nearYaw: number;
      nearPitch: number;
      nearChildren: number;
      midRate: number;
      midYaw: number;
      midPitch: number;
      midChildren: number;
      farRate: number;
      farYaw: number;
      farPitch: number;
      farChildren: number;
      foundationNearestRate: number;
      foundationNearestYaw: number;
      foundationNearestPitch: number;
      foundationNearestRoll: number;
      foundationNearestChildren: number;
      foundationNearestGrounded: boolean;
      foundationNearestPlacement: string;
      foundationNearestVerticalScale: number;
      foundationNearestChunkSize: number;
      foundationNearestLocalRadius: number;
      foundationNearestMinY: number;
      foundationNearestMaxY: number;
      foundationNearestSampleX: number;
      foundationNearestSampleZ: number;
      foundationNearestUnderfootInstances: number;
      foundationNearestAnchorX: number;
      foundationNearestAnchorZ: number;
      foundationCompressedRate: number;
      foundationCompressedYaw: number;
      foundationCompressedPitch: number;
      foundationCompressedChildren: number;
      foundationCompressedGrounded: boolean;
      foundationCompressedPlacement: string;
      foundationRugVisible: boolean;
      foundationOverlayVisible: boolean;
      foundationRugOffsetX: number;
      foundationRugOffsetY: number;
      literalFoundationOffsetX: number;
      literalFoundationOffsetY: number;
      transitionRugVisible: boolean;
      transitionRugMode: "none" | "plane" | "shell";
      transitionRugOpacity: number;
      transitionHandoffFlatten: number;
      transitionOutgoingPickups: number;
      transitionIncomingPickups: number;
      transitionOutgoingMeanDistance: number;
      transitionOutgoingMeanBaseY: number;
      transitionOutgoingMeanSurfaceClearance: number;
      transitionOutgoingMeanRenderedY: number;
      transitionOutgoingMeanAbsoluteSurfaceClearance: number;
      transitionOutgoingMaxAbsoluteSurfaceClearance: number;
      transitionOutgoingMinSurfaceClearance: number;
      transitionOutgoingMeanRenderedScaleY: number;
      transitionIncomingMaxRenderedScaleY: number;
      transitionIncomingScale: number;
    };
    pickups: {
      active: number;
      current: number;
      resident: number;
      retiring: number;
      queued: number;
      target: number;
      totalSpawned: number;
      spawnedLastFrame: number;
      maxSpawnedPerFrame: number;
      maxPerFrame: number;
      workBudgetMs: number;
      deferredDisposals: number;
      semanticBlockers: number;
      semanticBlockerPlannedNavigationRadius: number;
      lodLargePickups: number;
      physicalPoseLocked: number;
      physicalPoseFar: number;
      physicalPoseMismatches: number;
      semanticBlockerPairClearance: number;
      semanticBlockerPlayableClearance: number;
      outsidePlayable: number;
      oversizedCameraClearance: number;
      singletonIds: string[];
      authoredAnchorIds: string[];
      authoredForms: Array<{
        anchorId: string;
        curioId: string;
        form: string;
        x: number;
        z: number;
      }>;
      genericMinBaseY: number;
      genericMaxBaseY: number;
      genericCount: number;
    };
    representations: {
      richPickups: number;
      simplePickups: number;
      silhouetteDrawCalls: number;
      silhouetteBadgeInstances: number;
      genericPickups: number;
      attachments: number;
      proxyPieces: number;
      proxyFamilies: number;
      proxyRefreshRequests: number;
      proxyRebuilds: number;
      proxyRefreshPending: boolean;
      richMashDrawCalls: number;
      visibleAttachments: number;
      attachmentProxyActive: boolean;
      attachmentScale: number;
      attachmentDistance: number;
      effectiveRadius: number;
      compoundNavigationRadius: number;
      contactCoreRadius: number;
      seedVisible: boolean;
      seedOnly: boolean;
      contactProxyCount: number;
      attachmentIds: string[];
      attachmentDistances: number[];
      attachmentPhysicalCenterDistances: number[];
    };
    world: {
      kind: string;
      surface: string;
      representation: string;
      topology: string;
      sceneId?: string;
      literalStage: string | null;
      literalSceneOrigin: { x: number; z: number } | null;
      literalPlayableBounds: {
        minX: number;
        maxX: number;
        minZ: number;
        maxZ: number;
      } | null;
      literalPlayableRegions: number;
      foundationMappedSurfaces: number;
      semanticViewScale: number;
      foundationLayers: number[];
      foundationPresentation: string;
      foundationNearest: string | null;
      foundationCompressed: string[];
      foundationAncestryCount: number;
      foundationKey: string;
      groundVisible: boolean;
      foundationSurfaceMemory: boolean;
      dustVisible: boolean;
      environmentChildren: number;
      atmosphericCloudTop: boolean;
      substrateChildren: number;
      substrateAuthoredInstances: number;
      substrateGenericInstances: number;
      substrateRenderedAuthoredInstances: number;
      substrateRenderedGenericInstances: number;
    };
    player: {
      x: number;
      y: number;
      z: number;
      surfaceY: number;
      groundSupportRadius: number;
      rollQuaternion: [number, number, number, number];
      literalPlayableClearance: number;
      cameraX: number;
      cameraY: number;
      cameraZ: number;
      cameraLiteralPlayableClearance: number;
      cameraDistance: number;
      projectedDiameter: number;
      horizontalFov: number;
    };
    quality: "high" | "balanced" | "battery";
    drawCalls: number;
    triangles: number;
    budget: {
      maxDrawCalls: number;
      maxTriangles: number;
    };
    drawBudget: {
      base: number;
      pipelineReserve: number;
      richBudget: number;
      richUsed: number;
      environmentSuppressed: boolean;
      substrateSuppressed: boolean;
    };
    bursts: {
      active: number;
      limit: number;
    };
    fitCues: {
      active: number;
      limit: number;
    };
  };
};

async function enablePerformanceDiagnostics(
  page: Page,
  forcedQuality?: "high" | "balanced" | "battery",
) {
  await page.addInitScript((quality) => {
    Object.assign(window, {
      __QUARKATAMARI_PERFORMANCE_REQUESTED__: true,
      ...(quality
        ? { __QUARKATAMARI_FORCED_QUALITY__: quality }
        : {}),
    });
  }, forcedQuality);
}

async function captureThreeScenes(page: Page) {
  await page.addInitScript(() => {
    const scenes: unknown[] = [];
    const devtools = new EventTarget();
    devtools.addEventListener("observe", (event) => {
      const observed = (event as CustomEvent).detail as { isScene?: boolean };
      if (observed?.isScene) scenes.push(observed);
    });
    Object.assign(window, {
      __THREE_DEVTOOLS__: devtools,
      __QUARKATAMARI_SCENES__: scenes,
    });
  });
}

async function readSceneObjectWorldPosition(page: Page, objectName: string) {
  return page.evaluate((name) => {
    const scenes = (
      window as typeof window & {
        __QUARKATAMARI_SCENES__?: Array<{
          traverse: (visit: (object: Record<string, any>) => void) => void;
        }>;
      }
    ).__QUARKATAMARI_SCENES__ ?? [];
    let position: { x: number; y: number; z: number } | null = null;
    for (const scene of scenes) {
      scene.traverse((object) => {
        if (String(object.name) !== name || !object.matrixWorld) return;
        object.updateMatrixWorld?.(true);
        const elements = object.matrixWorld.elements as number[];
        position = { x: elements[12], y: elements[13], z: elements[14] };
      });
    }
    return position;
  }, objectName);
}

async function seedPerformanceProfile(
  page: Page,
  profile: "standard" | "battery",
) {
  await page.addInitScript((selectedProfile) => {
    localStorage.setItem(
      "quantamari-performance-profile",
      selectedProfile,
    );
  }, profile);
}

async function readPerformanceDiagnostics(page: Page) {
  return page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        snapshot: () => PerformanceSnapshot;
        removePickups: (count: number) => {
          removed: number;
          active: number;
          queued: number;
        };
        completeLayer: () => boolean;
        previewEra: (index: number) => number;
        emitPickupBursts: (count: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.snapshot() ?? null;
  });
}

async function inspectInstanceColors(page: Page) {
  return page.evaluate(() => {
    const scenes = (
      window as typeof window & {
        __QUARKATAMARI_SCENES__?: Array<{
          traverse: (visit: (object: Record<string, any>) => void) => void;
        }>;
      }
    ).__QUARKATAMARI_SCENES__ ?? [];
    let checked = 0;
    const offenders: string[] = [];
    for (const scene of scenes) {
      scene.traverse((object) => {
        if (
          !object.isInstancedMesh ||
          !object.instanceColor ||
          object.count === 0 ||
          object.geometry.getAttribute("color")
        ) {
          return;
        }
        checked += 1;
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        if (materials.some((material) => material.vertexColors === true)) {
          offenders.push(object.name || object.uuid);
        }
      });
    }
    return { checked, offenders };
  });
}

// The game menu hands focus back in the same synchronous flush that closes
// its dialog, so once the dialog is observed hidden the opener is already the
// active element. One read, no polling: a regression to a deferred handoff
// fails here instead of hiding behind a retry.
async function expectMenuClosedWithFocusOn(menu: Locator, opener: Locator) {
  await expect(menu).toBeHidden();
  expect(
    await opener.evaluate((element) => document.activeElement === element),
  ).toBe(true);
}

async function begin(page: Page, mode: "Long game" | "Learning tour" = "Learning tour") {
  await page.goto(appPath);
  await page
    .getByRole("button", {
      name: mode === "Long game" ? "Play Long Game" : "Play Learning Tour",
    })
    .click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
}

async function seedAttachedFoam(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: "theory-playground",
        progress: 0,
        picked: 1,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: 0,
        sound: false,
        mash: [
          {
            eraId: "theory-playground",
            curioId: "theory-playground/foam-bubble",
            position: [3, 0.2, 0.1],
            rotation: [0.1, 0.2, 0.3],
            scale: [1.5, 1.5, 1.5],
            mergedInside: false,
          },
        ],
        collection: [],
      }),
    );
  });
}

async function seedLearningEra(page: Page, eraId: string, zooms: number) {
  await page.addInitScript(({ savedEraId, savedZooms }) => {
    if (localStorage.getItem("everything-roll-save-v4")) return;
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: savedEraId,
        progress: 0,
        picked: 0,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: savedZooms,
        cycles: 0,
        sound: false,
        mash: [],
        collection: [],
      }),
    );
  }, { savedEraId: eraId, savedZooms: zooms });
}

async function seedLumpyGranuleBody(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: "granule-ground",
        progress: 0,
        picked: 1,
        unitemizedPicked: 0,
        x: 0,
        z: 10,
        zooms: 12,
        cycles: 0,
        sound: false,
        mash: [
          {
            eraId: "granule-ground",
            curioId: "granule-ground/rice-grain",
            position: [8, 0, 0],
            rotation: [0, 0, 0],
            scale: [1, 1, 1],
            mergedInside: false,
            aggregateLayout: 1,
          },
        ],
        collection: [],
      }),
    );
  });
}

async function seedLongPeriodicBody(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: "built-environment",
        progress: 0,
        picked: 1,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: 20,
        cycles: 0,
        sound: false,
        mash: [
          {
            eraId: "built-environment",
            curioId: "built-environment/bungalow",
            position: [48, 0, 0],
            rotation: [0, 0, 0],
            scale: [1, 1, 1],
            mergedInside: false,
            aggregateLayout: 1,
          },
        ],
        collection: [],
      }),
    );
  });
}

async function seedReadyJourney(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "journey",
        eraId: "theory-playground",
        progress: 1,
        picked: 0,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: 0,
        cycles: 0,
        sound: false,
        mash: [],
        collection: [],
      }),
    );
  });
}

async function seedAlmostReadyJourney(page: Page, eraId: string) {
  await page.addInitScript((savedEraId) => {
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "journey",
        eraId: savedEraId,
        progress: 0.999999,
        picked: 0,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: 0,
        cycles: 0,
        sound: false,
        mash: [],
        collection: [],
      }),
    );
  }, eraId);
}

async function seedDenseDistinctMash(page: Page, count = 90) {
  const specimens = mashStressCatalog.slice(0, count);
  const eraId = specimens.at(-1)?.eraId ?? "theory-playground";
  await page.addInitScript(({ savedEraId, savedSpecimens }) => {
    const mash = savedSpecimens.map((specimen, index) => {
      const angle = index * Math.PI * (3 - Math.sqrt(5));
      const radius = 0.62 + (index % 3) * 0.06;
      return {
        eraId: specimen.eraId,
        curioId: specimen.curioId,
        position: [
          Math.cos(angle) * radius,
          ((index % 5) - 2) * 0.08,
          Math.sin(angle) * radius,
        ],
        rotation: [index * 0.13, index * 0.21, index * 0.08],
        scale: [0.18, 0.18, 0.18],
        mergedInside: true,
      };
    });
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: savedEraId,
        progress: 0,
        picked: mash.length,
        unitemizedPicked: mash.length,
        x: 0,
        z: 0,
        zooms: 0,
        cycles: 0,
        sound: false,
        mash,
        collection: [],
      }),
    );
  }, { savedEraId: eraId, savedSpecimens: specimens });
}

async function seedMultiEraMash(page: Page) {
  await page.addInitScript(() => {
    if (localStorage.getItem("everything-roll-save-v4")) return;
    const mash = [
      ["theory-playground", "foam-bubble"],
      ["particle-probe-frontier", "field-ripple"],
      ["quarks-gluons", "up-quark-trace"],
      ["hadron-forge", "proton"],
    ].map(([eraId, curioId], index) => ({
      eraId,
      curioId: `${eraId}/${curioId}`,
      position: [0.58 + index * 0.12, 0.08 * index, 0.1 * index],
      rotation: [0.1 * index, 0.2, 0.3],
      scale: [0.2, 0.2, 0.2],
      mergedInside: false,
    }));
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: "hadron-forge",
        progress: 0.15,
        picked: mash.length,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: 3,
        sound: false,
        mash,
        collection: [],
      }),
    );
  });
}

test("boots the static game at its production root", async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  await page.addInitScript(() => {
    const scenes: unknown[] = [];
    const devtools = new EventTarget();
    devtools.addEventListener("observe", (event) => {
      const observed = (event as CustomEvent).detail as { isScene?: boolean };
      if (observed?.isScene) scenes.push(observed);
    });
    Object.assign(window, {
      __THREE_DEVTOOLS__: devtools,
      __QUARKATAMARI_SCENES__: scenes,
    });
  });

  await page.goto(appPath);
  await expect(
    page.getByRole("heading", { name: /You are not a ball/ }),
  ).toBeVisible();
  const buildStamp = page.getByTestId("build-stamp");
  await expect(buildStamp).toContainText(`v${appVersion} · `);
  await expect(buildStamp).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Play Long Game" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Play Learning Tour" }),
  ).toBeVisible();

  const menuTrigger = page.getByRole("button", { name: "Open game menu" });
  await expect(menuTrigger).toBeVisible();
  await menuTrigger.click();
  const menu = page.getByRole("dialog", { name: "Game menu" });
  await expect(menu).toBeVisible();
  await expect(
    menu.getByRole("switch", { name: /Battery Optimized/ }),
  ).toHaveAttribute("aria-checked", "false");
  await expect(menu.getByRole("link", { name: "Save rescue" })).toHaveAttribute(
    "href",
    "/rescue",
  );
  await expect(menu.getByRole("link", { name: "Save rescue" })).toHaveAttribute(
    "rel",
    "external",
  );
  await menu.getByRole("button", { name: "About Quantamari" }).click();
  await expect(
    menu.getByRole("heading", { name: "About Quantamari" }),
  ).toBeVisible();
  await expect(menu.getByTestId("about-build")).toHaveText(
    (await buildStamp.textContent())?.trim() ?? "",
  );
  await expect(menu.locator("footer").getByText(/^v\d/)).toHaveCount(0);
  await expect(menu.getByRole("link", { name: "roy" })).toHaveAttribute(
    "href",
    "https://royashbrook.com",
  );
  await expect(menu.getByRole("link", { name: "ai" })).toHaveAttribute(
    "href",
    "https://royashbrook.com/agents",
  );
  await expect(menu.getByRole("link", { name: "sponsor me" })).toHaveAttribute(
    "href",
    "https://github.com/sponsors/royashbrook",
  );
  await page.keyboard.press("Escape");
  await expect(
    menu.getByRole("heading", { name: "About Quantamari" }),
  ).toBeHidden();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expectMenuClosedWithFocusOn(menu, menuTrigger);
  const startButton = page.getByRole("button", { name: "Play Long Game" });
  await startButton.focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expectMenuClosedWithFocusOn(menu, startButton);

  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  for (const selector of [".scale-card", ".stats"]) {
    await expect(page.locator(selector)).toHaveCSS("transform", "none");
  }
  await expect(page.locator(".fact-card")).toHaveCount(0);

  const wrongPathResources = await page.evaluate((basePath) =>
    performance
      .getEntriesByType("resource")
      .map((entry) => new URL(entry.name))
      .filter((url) => url.origin === location.origin)
      .filter((url) => !url.pathname.startsWith(basePath))
      .map((url) => url.pathname), appPath);
  expect(wrongPathResources).toEqual([]);
  const instanceColorDiagnostics = await inspectInstanceColors(page);
  expect(instanceColorDiagnostics.offenders).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("field guide hydrates a stable-ID v4 collection", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: "theory-playground",
        progress: 0.25,
        picked: 2,
        unitemizedPicked: 0,
        x: 0,
        z: 0,
        zooms: 0,
        sound: false,
        mash: [],
        collection: [
          {
            eraId: "theory-playground",
            curioId: "theory-playground/foam-bubble",
            count: 2,
            firstPick: 1,
            lastPick: 2,
          },
        ],
      }),
    );
  });

  await page.goto(appPath);
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  await page.getByRole("button", { name: "Open rolled-up field guide" }).click();
  const guide = page.getByRole("dialog", { name: "Your rolled-up field guide" });
  await expect(guide).toBeVisible();
  await expect(guide.getByText("Foam bubble")).toBeVisible();
  await expect(guide.getByLabel("2 collected")).toBeVisible();
  await expect(guide.getByRole("status")).toContainText("234 guide entries");
  await expect(guide.getByRole("status")).toContainText("1 / 234 found");
  await expect(guide.getByRole("article")).toHaveCount(48);
  await expect(
    guide.getByRole("button", { name: "Show 48 more finds" }),
  ).toBeVisible();
  await expect(guide.getByLabel("Collection achievements")).toContainText(
    "First Find",
  );

  await guide.getByRole("button", { name: "Missing" }).click();
  await expect(guide.getByRole("status")).toContainText("233 guide entries");
  await expect(guide.getByText("Foam bubble")).toHaveCount(0);
  const search = guide.getByRole("searchbox", {
    name: "Find a rolled-up thing",
  });
  await search.fill("Earth");
  const lockedEarth = guide.getByRole("article", {
    name: "Earth, not yet found",
    exact: true,
  });
  await expect(lockedEarth).toBeVisible();
  await expect(lockedEarth).toContainText("RARE FIND · LANDMARK · ONE OF ONE");
  await expect(lockedEarth).toContainText(
    "Science reference unlocks with this find",
  );

  await search.fill("");
  await guide.getByRole("button", { name: "Found" }).click();
  await expect(guide.getByRole("status")).toContainText("1 guide entry");
  await expect(guide.getByText("Foam bubble")).toBeVisible();
  await page.getByRole("button", { name: "Close field guide" }).click();
  await expect(guide).toBeHidden();
});

test("browser changes survive a page reload", async ({ page }) => {
  await begin(page);
  await page.getByRole("button", { name: "Open game menu" }).click();
  await page.getByRole("button", { name: "Mute sound" }).click();
  await page.reload();

  await expect(
    page.getByRole("button", { name: "Play Learning Tour" }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          JSON.parse(
            localStorage.getItem("everything-roll-save-v4") ?? "{}",
          ).mode,
      ),
    )
    .toBe("learning");
  await page.getByRole("button", { name: "Open game menu" }).click();
  await expect(
    page.getByRole("button", { name: "Turn on sound" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
});

test("performance profile changes only by explicit persisted choice", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page);
  await seedDenseDistinctMash(page);
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.performanceProfile,
    )
    .toBe("standard");
  const standard = await readPerformanceDiagnostics(page);
  expect(standard?.runtime.quality).toBe("balanced");
  expect(standard?.runtime.adaptiveQuality).toBe(false);
  expect(standard?.runtime.profileSettings).toMatchObject({
    targetFps: 30,
    idleTargetFps: 24,
    pixelRatioCap: 1.25,
    shadows: false,
  });
  expect(standard?.runtime.representations.attachments).toBeLessThanOrEqual(6);
  expect(standard?.runtime.representations.richMashDrawCalls).toBeLessThanOrEqual(
    18,
  );
  expect(standard?.runtime.representations.proxyFamilies).toBeGreaterThan(20);
  expect(
    (standard?.runtime.representations.attachments ?? 0) +
      (standard?.runtime.representations.proxyPieces ?? 0),
  ).toBe(MAX_VISIBLE_MASH_PIECES);
  expect(standard?.runtime.representations.genericPickups).toBe(0);
  const semanticPopulation = standard?.runtime.pickups.target;
  const standardWorldGeneration = standard?.runtime.worldGeneration;
  await page.waitForTimeout(5_500);
  const afterStandardMeasurement = await readPerformanceDiagnostics(page);
  expect(afterStandardMeasurement?.runtime.performanceProfile).toBe(
    "standard",
  );
  expect(afterStandardMeasurement?.runtime.quality).toBe("balanced");
  expect(afterStandardMeasurement?.runtime.worldGeneration).toBe(
    standardWorldGeneration,
  );
  expect(afterStandardMeasurement?.runtime.drawCalls).toBeLessThanOrEqual(
    afterStandardMeasurement?.runtime.budget.maxDrawCalls ?? 0,
  );
  await page.keyboard.down("ArrowUp");
  try {
    await page.waitForTimeout(500);
    for (let sample = 0; sample < 6; sample += 1) {
      const moving = await readPerformanceDiagnostics(page);
      expect(
        moving?.runtime.drawCalls,
        `moving compact Standard sample ${sample} exceeded its draw-call budget`,
      ).toBeLessThanOrEqual(moving?.runtime.budget.maxDrawCalls ?? 0);
      await page.waitForTimeout(250);
    }
  } finally {
    await page.keyboard.up("ArrowUp");
  }
  const afterStandardMovement = await readPerformanceDiagnostics(page);
  expect(
    (afterStandardMovement?.runtime.representations.attachments ?? 0) +
      (afterStandardMovement?.runtime.representations.proxyPieces ?? 0),
  ).toBe(MAX_VISIBLE_MASH_PIECES);

  await page.getByRole("button", { name: "Open game menu" }).click();
  const profileSwitch = page.getByRole("switch", {
    name: /Battery Optimized/,
  });
  await profileSwitch.click();
  await expect(profileSwitch).toHaveAttribute("aria-checked", "true");
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.performanceProfile,
      { timeout: 30_000 },
    )
    .toBe("battery");
  const battery = await readPerformanceDiagnostics(page);
  expect(battery?.runtime.quality).toBe("battery");
  expect(battery?.runtime.adaptiveQuality).toBe(false);
  expect(battery?.runtime.profileSettings).toMatchObject({
    targetFps: 30,
    idleTargetFps: 15,
    pixelRatioCap: 1,
    shadows: false,
  });
  expect(battery?.runtime.representations.attachments).toBeLessThanOrEqual(4);
  expect(battery?.runtime.representations.richMashDrawCalls).toBeLessThanOrEqual(
    12,
  );
  expect(
    (battery?.runtime.representations.attachments ?? 0) +
      (battery?.runtime.representations.proxyPieces ?? 0),
  ).toBe(MAX_VISIBLE_MASH_PIECES);
  expect(battery?.runtime.representations.proxyFamilies).toBeGreaterThan(20);
  expect(battery?.runtime.representations.proxyFamilies).toBeLessThanOrEqual(
    battery?.runtime.representations.proxyPieces ?? 0,
  );
  expect(battery?.runtime.pickups.target).toBe(semanticPopulation);

  await page.getByRole("button", { name: "Resume rolling" }).click();
  const stableWorldGeneration = battery?.runtime.worldGeneration;
  await page.waitForTimeout(5_500);
  const afterMeasurementWindow = await readPerformanceDiagnostics(page);
  expect(afterMeasurementWindow?.runtime.performanceProfile).toBe("battery");
  expect(afterMeasurementWindow?.runtime.quality).toBe("battery");
  expect(afterMeasurementWindow?.runtime.worldGeneration).toBe(
    stableWorldGeneration,
  );

  const stored = await page.evaluate(() => ({
    profile: localStorage.getItem("quantamari-performance-profile"),
    save: JSON.parse(
      localStorage.getItem("everything-roll-save-v4") ?? "{}",
    ) as Record<string, unknown>,
  }));
  expect(stored.profile).toBe("battery");
  expect(stored.save.performanceProfile).toBeUndefined();

  await page.reload();
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  await page.getByRole("button", { name: "Open game menu" }).click();
  await expect(
    page.getByRole("switch", { name: /Battery Optimized/ }),
  ).toHaveAttribute("aria-checked", "true");
});

test("battery far pickups adopt their collision pose before contact", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1280, height: 720 });
  await enablePerformanceDiagnostics(page, "battery");
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.queued ?? 1,
      { timeout: 30_000 },
    )
    .toBe(0);

  await expect
    .poll(async () => {
      const approached = await page.evaluate(() => {
        const diagnostics = (
          window as typeof window & {
            __QUARKATAMARI_PERFORMANCE__?: {
              approachFarFloatingPickup: () => { curioId: string } | null;
            };
          }
        ).__QUARKATAMARI_PERFORMANCE__;
        return diagnostics?.approachFarFloatingPickup() ?? null;
      });
      return approached !== null;
    })
    .toBe(true);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups
          .physicalPoseFar ?? 0,
    )
    .toBeGreaterThan(0);
  const physicalPose = await readPerformanceDiagnostics(page);
  expect(physicalPose?.runtime.pickups.physicalPoseLocked).toBeGreaterThan(0);
  expect(physicalPose?.runtime.pickups.physicalPoseMismatches).toBe(0);
});

test("game menu freezes the world and Escape resumes it", async ({ page }) => {
  await enablePerformanceDiagnostics(page);
  await begin(page);

  const startingPlayer = (await readPerformanceDiagnostics(page))?.runtime.player;
  expect(startingPlayer).toBeDefined();
  await page.keyboard.down("d");
  await expect
    .poll(
      async () => {
        const player = (await readPerformanceDiagnostics(page))?.runtime.player;
        return player
          ? Math.hypot(
              player.x - (startingPlayer?.x ?? 0),
              player.z - (startingPlayer?.z ?? 0),
            )
          : 0;
      },
      { timeout: 15_000 },
    )
    .toBeGreaterThan(0.01);

  await page.getByRole("button", { name: "Open game menu" }).click();
  const menu = page.getByRole("dialog", { name: "Game menu" });
  await expect(menu).toBeVisible();
  await page.keyboard.up("d");
  const pausedPlayer = (await readPerformanceDiagnostics(page))?.runtime.player;
  await page.waitForTimeout(750);
  expect((await readPerformanceDiagnostics(page))?.runtime.player).toMatchObject({
    x: pausedPlayer?.x,
    z: pausedPlayer?.z,
  });

  await menu.getByRole("button", { name: "Resume rolling" }).click();
  await page.keyboard.down("d");
  try {
    await expect
      .poll(
        async () => {
          const player = (await readPerformanceDiagnostics(page))?.runtime.player;
          return player
            ? Math.hypot(
                player.x - (pausedPlayer?.x ?? 0),
                player.z - (pausedPlayer?.z ?? 0),
              )
            : 0;
        },
        { timeout: 15_000 },
      )
      .toBeGreaterThan(0.01);
  } finally {
    await page.keyboard.up("d");
  }

  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await page.keyboard.press("Escape");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  const escapedPlayer = (await readPerformanceDiagnostics(page))?.runtime.player;
  await page.keyboard.down("d");
  try {
    await expect
      .poll(
        async () => {
          const player = (await readPerformanceDiagnostics(page))?.runtime.player;
          return player
            ? Math.hypot(
                player.x - (escapedPlayer?.x ?? 0),
                player.z - (escapedPlayer?.z ?? 0),
              )
            : 0;
        },
        { timeout: 15_000 },
      )
      .toBeGreaterThan(0.01);
  } finally {
    await page.keyboard.up("d");
  }

  await page
    .getByRole("button", { name: "Open scale and science atlas" })
    .click();
  const atlas = page.getByRole("dialog", { name: "Scale and science atlas" });
  await expect(atlas).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(atlas).toBeHidden();
  await expect(menu).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(menu).toBeVisible();

  await menu.getByRole("button", { name: "Field guide" }).click();
  const guide = page.getByRole("dialog", {
    name: "Your rolled-up field guide",
  });
  await expect(guide).toBeVisible();
  await expect(menu).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(guide).toBeHidden();
  await expect(menu).toBeVisible();

  await menu.getByRole("button", { name: "Scale & science" }).click();
  await expect(atlas).toBeVisible();
  await expect(menu).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(atlas).toBeHidden();
  await expect(menu).toBeVisible();
  await menu.getByRole("button", { name: "Resume rolling" }).click();
  await expect(menu).toBeHidden();
});

test("reset clears Quantamari progress in every open tab", async ({
  page,
  context,
}) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem("quarkatamari-reset-test-seeded")) return;
    sessionStorage.setItem("quarkatamari-reset-test-seeded", "true");
    localStorage.setItem(
      "everything-roll-save-v4",
      JSON.stringify({
        version: 4,
        mode: "learning",
        eraId: "theory-playground",
        progress: 0.75,
        picked: 9,
        unitemizedPicked: 0,
        x: 2,
        z: 3,
        zooms: 0,
        sound: false,
        mash: [],
        collection: [],
      }),
    );
    localStorage.setItem("everything-roll-save-v3", "legacy-v3");
    localStorage.setItem("everything-roll-save-v2", "legacy-v2");
    localStorage.setItem("quantamari-performance-profile", "battery");
    localStorage.setItem("unrelated-origin-data", "keep-me");
  });
  await page.goto(appPath);
  const otherPage = await context.newPage();
  await otherPage.goto(appPath);
  await otherPage.getByRole("button", { name: "Play Long Game" }).click();
  await expect(otherPage.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });

  await page.getByRole("button", { name: "Open game menu" }).click();
  const menu = page.getByRole("dialog", { name: "Game menu" });
  await menu.getByRole("button", { name: "Reset all progress" }).click();
  await expect(
    menu.getByRole("heading", { name: "Reset all progress?" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => ({
      v4: localStorage.getItem("everything-roll-save-v4"),
      v3: localStorage.getItem("everything-roll-save-v3"),
      v2: localStorage.getItem("everything-roll-save-v2"),
      profile: localStorage.getItem("quantamari-performance-profile"),
      unrelated: localStorage.getItem("unrelated-origin-data"),
    })),
  ).toMatchObject({
    v4: expect.any(String),
    v3: "legacy-v3",
    v2: "legacy-v2",
    profile: "battery",
    unrelated: "keep-me",
  });

  await menu.getByRole("button", { name: "Cancel" }).click();
  await menu.getByRole("button", { name: "Reset all progress" }).click();
  const reloads = Promise.all([
    page.waitForEvent("framenavigated"),
    otherPage.waitForEvent("framenavigated"),
  ]);
  await menu.getByRole("button", { name: "Reset everything" }).click();
  await reloads;
  await expect(
    page.getByRole("heading", { name: /You are not a ball/ }),
  ).toBeVisible({ timeout: 30_000 });
  await expect(
    otherPage.getByRole("heading", { name: /You are not a ball/ }),
  ).toBeVisible({ timeout: 30_000 });
  expect(
    await page.evaluate(() => ({
      v4: localStorage.getItem("everything-roll-save-v4"),
      v3: localStorage.getItem("everything-roll-save-v3"),
      v2: localStorage.getItem("everything-roll-save-v2"),
      profile: localStorage.getItem("quantamari-performance-profile"),
      unrelated: localStorage.getItem("unrelated-origin-data"),
    })),
  ).toEqual({
    v4: null,
    v3: null,
    v2: null,
    profile: "battery",
    unrelated: "keep-me",
  });
  expect(
    await otherPage.evaluate(() => ({
      v4: localStorage.getItem("everything-roll-save-v4"),
      v3: localStorage.getItem("everything-roll-save-v3"),
      v2: localStorage.getItem("everything-roll-save-v2"),
      profile: localStorage.getItem("quantamari-performance-profile"),
      unrelated: localStorage.getItem("unrelated-origin-data"),
    })),
  ).toEqual({
    v4: null,
    v3: null,
    v2: null,
    profile: "battery",
    unrelated: "keep-me",
  });
  await otherPage.close();
});

test("multi-era rich and proxy mash pieces survive a save reload", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedMultiEraMash(page);
  await begin(page);

  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? snapshot.runtime.representations.attachments +
              snapshot.runtime.representations.proxyPieces
          : 0;
      },
      { timeout: 30_000 },
    )
    .toBe(4);
  const beforeReload = await readPerformanceDiagnostics(page);
  const expectedRepresentations = {
    era: beforeReload?.runtime.era,
    attachments: beforeReload?.runtime.representations.attachments,
    proxyPieces: beforeReload?.runtime.representations.proxyPieces,
  };
  expect(expectedRepresentations.era).toBe(3);
  expect(expectedRepresentations.attachments).toBeGreaterThan(0);
  expect(expectedRepresentations.proxyPieces).toBeGreaterThan(0);

  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  expect(
    await page.evaluate(() => {
      const save = JSON.parse(
        localStorage.getItem("everything-roll-save-v4") ?? "{}",
      );
      return Array.isArray(save.mash) ? save.mash.length : 0;
    }),
  ).toBe(4);

  await begin(page);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              era: snapshot.runtime.era,
              attachments: snapshot.runtime.representations.attachments,
              proxyPieces: snapshot.runtime.representations.proxyPieces,
            }
          : null;
      },
      { timeout: 30_000 },
    )
    .toEqual(expectedRepresentations);
});

test("Scale Lab previews a layer without replacing the journey", async ({
  page,
}) => {
  await begin(page);
  const journeyLayer = await page.locator(".scale-card .kicker span").first().textContent();

  await page.getByRole("button", { name: "Open scale and science atlas" }).click();
  const atlas = page.getByRole("dialog", { name: "Scale and science atlas" });
  await expect(atlas).toBeVisible();
  await page.getByLabel("Choose a scale layer").fill("12");
  await expect(atlas.getByText("Dust Country", { exact: true })).toBeVisible();
  await atlas.getByRole("button", { name: "Preview in 3D" }).click();

  await expect(page.getByText("Scale Lab preview · progress paused")).toBeVisible();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  await page.getByRole("button", { name: "Return to journey" }).click();
  await expect(page.getByText("Scale Lab preview · progress paused")).toBeHidden();
  await expect(page.locator(".scale-card .kicker span").first()).toHaveText(
    journeyLayer ?? "Theory Playground",
  );

  await page.keyboard.press("i");
  await expect(atlas).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(atlas).toBeHidden();
});

test("mobile layout keeps pointer steering and the canvas in the viewport", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page);
  await begin(page);
  await expect(
    page.getByText("◎ drag to roll · pinch to zoom"),
  ).toBeVisible();
  await expect(page.locator(".fact-card")).toHaveCount(0);
  await page.getByRole("button", { name: "Open game menu" }).click();
  await expect(page.getByRole("dialog", { name: "Game menu" })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBe(true);
  await page.getByRole("button", { name: "Resume rolling" }).click();

  const startPosition = (await readPerformanceDiagnostics(page))?.runtime
    .player ?? { x: 0, z: 0 };
  await page.mouse.move(195, 500);
  await page.mouse.down();
  try {
    await page.mouse.move(285, 500, { steps: 4 });
    await expect
      .poll(
        async () => {
          const player = (await readPerformanceDiagnostics(page))?.runtime.player;
          return player
            ? Math.hypot(player.x - startPosition.x, player.z - startPosition.z)
            : 0;
        },
        { timeout: 15_000 },
      )
      .toBeGreaterThan(0.01);
  } finally {
    await page.mouse.up();
  }
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const savedPosition = await page.evaluate(() => {
    const save = JSON.parse(
      localStorage.getItem("everything-roll-save-v4") ?? "{}",
    );
    return { x: Number(save.x ?? 0), z: Number(save.z ?? 0) };
  });
  expect(Math.hypot(savedPosition.x, savedPosition.z)).toBeGreaterThan(0);
});

test.describe("real touch input", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });

  test("the passive bottom dock lets touch drag steer and pinch drive the lens", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await enablePerformanceDiagnostics(page);
    await begin(page);
    await expect(page.locator(".surge-button")).toHaveCount(0);
    const dock = page.locator(".journey-dock");
    await expect(dock).toBeVisible();
    expect(
      await dock.evaluate((element) => getComputedStyle(element).pointerEvents),
    ).toBe("none");

    const cdp = await page.context().newCDPSession(page);
    const startPosition = (await readPerformanceDiagnostics(page))?.runtime
      .player ?? { x: 0, z: 0 };

    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 195, y: 800 }],
    });
    try {
      for (let step = 1; step <= 5; step += 1) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: 195 + step * 18, y: 800 }],
        });
      }
      await expect(page.locator(".joy-thumb")).toBeVisible();
      await expect
        .poll(
          async () => {
            const player = (await readPerformanceDiagnostics(page))?.runtime
              .player;
            return player
              ? Math.hypot(
                  player.x - startPosition.x,
                  player.z - startPosition.z,
                )
              : 0;
          },
          { timeout: 15_000 },
        )
        .toBeGreaterThan(0.01);
    } finally {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    }
    await expect(page.locator(".joy-thumb")).toBeHidden();

    // Two-finger pinch-out zooms the lens in (value drops below 1.00).
    const initialLens = await page
      .locator(".lens-control span")
      .textContent();
    expect(initialLens).toContain("1.00×");
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [
        { x: 170, y: 790, id: 0 },
        { x: 220, y: 790, id: 1 },
      ],
    });
    try {
      for (let step = 1; step <= 6; step += 1) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [
            { x: 170 - step * 12, y: 790, id: 0 },
            { x: 220 + step * 12, y: 790, id: 1 },
          ],
        });
      }
    } finally {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    }
    await expect
      .poll(async () =>
        Number(
          (await page.locator(".lens-control span").textContent())?.match(
            /([\d.]+)×/,
          )?.[1] ?? "1",
        ),
      )
      .toBeLessThan(1);
  });
});

test("desktop framing stays bounded and the nearest rug keeps authored identities", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await enablePerformanceDiagnostics(page, "high");
  await begin(page);
  const selected = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (eraIndex: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(20);
  });
  expect(selected).toBe(20);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              era: snapshot.runtime.era,
              target: snapshot.runtime.pickups.target,
              current: snapshot.runtime.pickups.current,
              queued: snapshot.runtime.pickups.queued,
              authored:
                snapshot.runtime.world.substrateAuthoredInstances,
              generic:
                snapshot.runtime.world.substrateGenericInstances,
              renderedAuthored:
                snapshot.runtime.world.substrateRenderedAuthoredInstances,
              renderedGeneric:
                snapshot.runtime.world.substrateRenderedGenericInstances,
              surfaceMemory:
                snapshot.runtime.world.foundationSurfaceMemory,
            }
          : null;
      },
      { timeout: 30_000 },
    )
    .toEqual({
      era: 20,
      target: DESKTOP_SEMANTIC_PICKUP_TARGET,
      current: DESKTOP_SEMANTIC_PICKUP_TARGET,
      queued: 0,
      authored: 128,
      generic: 520,
      renderedAuthored: 1152,
      renderedGeneric: 4680,
      surfaceMemory: true,
    });
  const desktop = await readPerformanceDiagnostics(page);
  expect(desktop?.runtime.player.horizontalFov).toBeLessThanOrEqual(58.001);
  expect(desktop?.runtime.drawCalls).toBeLessThanOrEqual(
    desktop?.runtime.budget.maxDrawCalls ?? 0,
  );
  expect(desktop?.runtime.triangles).toBeLessThanOrEqual(
    desktop?.runtime.budget.maxTriangles ?? 0,
  );
  expect(desktop?.runtime.drawBudget.richUsed).toBeLessThanOrEqual(
    desktop?.runtime.drawBudget.richBudget ?? 0,
  );
  await page.keyboard.down("ArrowUp");
  try {
    await page.waitForTimeout(500);
    for (let sample = 0; sample < 10; sample += 1) {
      const moving = await readPerformanceDiagnostics(page);
      expect(
        moving?.runtime.drawCalls,
        `moving Standard sample ${sample} exceeded its draw-call budget`,
      ).toBeLessThanOrEqual(moving?.runtime.budget.maxDrawCalls ?? 0);
      expect(
        moving?.runtime.triangles,
        `moving Standard sample ${sample} exceeded its triangle budget`,
      ).toBeLessThanOrEqual(moving?.runtime.budget.maxTriangles ?? 0);
      await page.waitForTimeout(250);
    }
  } finally {
    await page.keyboard.up("ArrowUp");
  }

  await page.setViewportSize({ width: 2560, height: 720 });
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.player.horizontalFov,
    )
    .toBeLessThanOrEqual(58.001);
  const ultrawide = await readPerformanceDiagnostics(page);
  expect(ultrawide?.runtime.pickups.target).toBe(
    DESKTOP_SEMANTIC_PICKUP_TARGET,
  );
  expect(ultrawide?.runtime.world.substrateGenericInstances).toBe(520);
});

test("every world presentation keeps N-1 underfoot or baked into a finite floor", async ({
  page,
}) => {
  test.setTimeout(70_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await begin(page);
  const cases = [
    {
      era: 2,
      presentation: "field",
      overlay: true,
      maxRadius: 28,
      minY: -1,
      maxY: 1,
      baked: false,
    },
    {
      era: 13,
      presentation: "surface",
      overlay: false,
      maxRadius: 96,
      minY: -1,
      maxY: 1,
      baked: true,
    },
    {
      era: 25,
      presentation: "shell",
      overlay: false,
      maxRadius: 52,
      minY: -22,
      maxY: 1.5,
      baked: false,
    },
    {
      era: 31,
      presentation: "distant-field",
      overlay: true,
      maxRadius: 28,
      minY: -1,
      maxY: 1,
      baked: false,
    },
  ] as const;

  for (const expected of cases) {
    const selected = await page.evaluate((eraIndex) => {
      const debugWindow = window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          previewEra: (index: number) => number;
        };
      };
      return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(eraIndex);
    }, expected.era);
    expect(selected).toBe(expected.era);
    await expect
      .poll(async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              era: snapshot.runtime.era,
              queued: snapshot.runtime.pickups.queued,
              populated:
                snapshot.runtime.pickups.current ===
                snapshot.runtime.pickups.target,
            }
          : null;
      }, { timeout: 30_000 })
      .toEqual({ era: expected.era, queued: 0, populated: true });
    const snapshot = await readPerformanceDiagnostics(page);
    const depth = snapshot?.runtime.backgroundDepth;
    expect(snapshot?.runtime.world.foundationPresentation).toBe(
      expected.presentation,
    );
    expect(depth?.foundationNearestRate).toBe(0);
    expect(depth?.foundationRugVisible).toBe(true);
    expect(depth?.foundationOverlayVisible).toBe(expected.overlay);
    if (expected.baked) {
      expect(snapshot?.runtime.world.substrateRenderedAuthoredInstances).toBe(0);
      expect(snapshot?.runtime.world.substrateRenderedGenericInstances).toBe(0);
    } else {
      expect(depth?.foundationNearestGrounded).toBe(true);
      expect(depth?.foundationNearestLocalRadius).toBeLessThanOrEqual(
        expected.maxRadius,
      );
      expect(depth?.foundationNearestMinY).toBeGreaterThan(expected.minY);
      expect(depth?.foundationNearestMaxY).toBeLessThan(expected.maxY);
    }
    if (expected.presentation === "shell" && !expected.baked) {
      expect(
        depth?.foundationNearestUnderfootInstances ?? 0,
      ).toBeGreaterThanOrEqual(8);
    }
    expect(snapshot?.runtime.drawCalls).toBeLessThanOrEqual(
      snapshot?.runtime.budget.maxDrawCalls ?? 0,
    );
    expect(snapshot?.runtime.triangles).toBeLessThanOrEqual(
      snapshot?.runtime.budget.maxTriangles ?? 0,
    );
  }
});

test("backdrop bands move while the nearest history stays underfoot", async ({
  page,
}) => {
  test.setTimeout(70_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "balanced");
  await begin(page);
  const selected = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (eraIndex: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(2);
  });
  expect(selected).toBe(2);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return snapshot
        ? {
            era: snapshot.runtime.era,
            presentation: snapshot.runtime.world.foundationPresentation,
            queued: snapshot.runtime.pickups.queued,
          }
        : null;
    })
    .toEqual({ era: 2, presentation: "field", queued: 0 });

  const before = await readPerformanceDiagnostics(page);
  expect(before).not.toBeNull();
  expect(before?.runtime.backgroundDepth.nearChildren).toBeGreaterThan(0);
  expect(before?.runtime.backgroundDepth.midChildren).toBeGreaterThan(0);
  expect(before?.runtime.backgroundDepth.farChildren).toBeGreaterThan(0);
  expect(before?.runtime.backgroundDepth.foundationNearestGrounded).toBe(
    true,
  );
  expect(before?.runtime.backgroundDepth.foundationRugVisible).toBe(true);
  expect(
    before?.runtime.backgroundDepth.foundationNearestChildren,
  ).toBeGreaterThan(0);
  expect(
    before?.runtime.backgroundDepth.foundationCompressedChildren,
  ).toBeGreaterThan(0);
  expect(before?.runtime.backgroundDepth.nearRate).toBeGreaterThan(
    before?.runtime.backgroundDepth.midRate ?? Number.POSITIVE_INFINITY,
  );
  expect(before?.runtime.backgroundDepth.midRate).toBeGreaterThan(
    before?.runtime.backgroundDepth.farRate ?? Number.POSITIVE_INFINITY,
  );
  expect(before?.runtime.backgroundDepth.foundationNearestRate).toBe(0);
  expect(before?.runtime.backgroundDepth.foundationNearestGrounded).toBe(
    true,
  );
  expect(before?.runtime.backgroundDepth.foundationNearestPlacement).toBe(
    "surface",
  );
  expect(
    before?.runtime.backgroundDepth.foundationNearestVerticalScale,
  ).toBeLessThan(0.25);
  expect(
    before?.runtime.backgroundDepth.foundationNearestLocalRadius,
  ).toBeLessThanOrEqual(28);
  expect(
    before?.runtime.backgroundDepth.foundationNearestMaxY,
  ).toBeLessThan(1);
  expect(before?.runtime.backgroundDepth.foundationRugVisible).toBe(true);
  expect(
    before?.runtime.backgroundDepth.foundationCompressedRate,
  ).toBeGreaterThan(0);

  const startZ = before?.runtime.player.z ?? 0;
  await page.keyboard.down("ArrowUp");
  try {
    await expect
      .poll(async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return Math.abs((snapshot?.runtime.player.z ?? startZ) - startZ);
      })
      .toBeGreaterThan(4);
  } finally {
    await page.keyboard.up("ArrowUp");
  }
  const after = await readPerformanceDiagnostics(page);
  expect(after).not.toBeNull();
  const angleDelta = (next = 0, previous = 0) =>
    Math.abs(Math.atan2(Math.sin(next - previous), Math.cos(next - previous)));
  const nearTravel = angleDelta(
    after?.runtime.backgroundDepth.nearPitch,
    before?.runtime.backgroundDepth.nearPitch,
  );
  const midTravel = angleDelta(
    after?.runtime.backgroundDepth.midPitch,
    before?.runtime.backgroundDepth.midPitch,
  );
  const farTravel = angleDelta(
    after?.runtime.backgroundDepth.farPitch,
    before?.runtime.backgroundDepth.farPitch,
  );
  const foundationNearestTravel = angleDelta(
    after?.runtime.backgroundDepth.foundationNearestPitch,
    before?.runtime.backgroundDepth.foundationNearestPitch,
  );
  const foundationCompressedTravel = angleDelta(
    after?.runtime.backgroundDepth.foundationCompressedPitch,
    before?.runtime.backgroundDepth.foundationCompressedPitch,
  );

  expect(nearTravel).toBeGreaterThan(midTravel);
  expect(midTravel).toBeGreaterThan(farTravel);
  expect(nearTravel).toBeGreaterThan(0.0045);
  expect(midTravel).toBeGreaterThan(0.0022);
  expect(farTravel).toBeGreaterThan(0.001);
  expect(nearTravel).toBeLessThan(0.05);
  expect(midTravel).toBeLessThan(0.03);
  expect(farTravel).toBeLessThan(0.015);
  expect(foundationNearestTravel).toBe(0);
  expect(foundationCompressedTravel).toBeGreaterThan(0);
  expect(after?.runtime.backgroundDepth.foundationNearestAnchorZ).toBe(
    before?.runtime.backgroundDepth.foundationNearestAnchorZ,
  );
  expect(after?.runtime.backgroundDepth.foundationRugOffsetY).not.toBe(
    before?.runtime.backgroundDepth.foundationRugOffsetY,
  );
  expect(after?.runtime.worldGeneration).toBe(before?.runtime.worldGeneration);
  expect(after?.runtime.drawCalls).toBeLessThanOrEqual(
    after?.runtime.budget.maxDrawCalls ?? 0,
  );
  expect(after?.runtime.triangles).toBeLessThanOrEqual(
    after?.runtime.budget.maxTriangles ?? 0,
  );

  const microscopicSelected = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (eraIndex: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(5);
  });
  expect(microscopicSelected).toBe(5);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return snapshot
        ? {
            era: snapshot.runtime.era,
            physicalRate: snapshot.runtime.backgroundDepth.environmentRate,
            nearChildren: snapshot.runtime.backgroundDepth.nearChildren,
            queued: snapshot.runtime.pickups.queued,
          }
        : null;
    })
    .toEqual({
      era: 5,
      physicalRate: 0,
      nearChildren: expect.any(Number),
      queued: 0,
    });
  const microscopicBefore = await readPerformanceDiagnostics(page);
  expect(
    microscopicBefore?.runtime.backgroundDepth.nearChildren,
  ).toBeGreaterThan(0);
  const microscopicStartZ = microscopicBefore?.runtime.player.z ?? 0;
  await page.keyboard.down("ArrowUp");
  try {
    await expect
      .poll(async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return Math.abs(
          (snapshot?.runtime.player.z ?? microscopicStartZ) -
            microscopicStartZ,
        );
      })
      .toBeGreaterThan(3);
  } finally {
    await page.keyboard.up("ArrowUp");
  }
  const microscopicAfter = await readPerformanceDiagnostics(page);
  expect(
    angleDelta(
      microscopicAfter?.runtime.backgroundDepth.nearPitch,
      microscopicBefore?.runtime.backgroundDepth.nearPitch,
    ),
  ).toBeGreaterThan(0);
  expect(microscopicAfter?.runtime.worldGeneration).toBe(
    microscopicBefore?.runtime.worldGeneration,
  );
});

test("reduced motion keeps backdrop depth styling without parallax", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await enablePerformanceDiagnostics(page, "balanced");
  await begin(page);
  const selected = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (eraIndex: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(2);
  });
  expect(selected).toBe(2);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      const depth = snapshot?.runtime.backgroundDepth;
      return depth
        ? {
            era: snapshot.runtime.era,
            reduced: depth.reducedMotion,
            nearRate: depth.nearRate,
            midRate: depth.midRate,
            farRate: depth.farRate,
            foundationNearestRate: depth.foundationNearestRate,
            foundationCompressedRate: depth.foundationCompressedRate,
          }
        : null;
    })
    .toEqual({
      era: 2,
      reduced: true,
      nearRate: 0,
      midRate: 0,
      farRate: 0,
      foundationNearestRate: 0,
      foundationCompressedRate: 0,
    });
  const before = await readPerformanceDiagnostics(page);
  expect(before?.runtime.backgroundDepth.nearChildren).toBeGreaterThan(0);
  expect(before?.runtime.backgroundDepth.midChildren).toBeGreaterThan(0);
  expect(before?.runtime.backgroundDepth.farChildren).toBeGreaterThan(0);
  const startZ = before?.runtime.player.z ?? 0;
  const moved = await page.evaluate(({ x, z }) => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          setPlayerPosition: (
            nextX: number,
            nextZ: number,
          ) => { x: number; z: number };
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.setPlayerPosition(x, z - 4) ?? null;
  }, before?.runtime.player ?? { x: 0, z: startZ });
  expect(moved?.z).toBeCloseTo(startZ - 4, 5);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return Boolean(
        snapshot &&
          Math.abs(snapshot.runtime.player.z - (startZ - 4)) < 0.01 &&
          snapshot.runtime.backgroundDepth.foundationRugOffsetY !==
            before?.runtime.backgroundDepth.foundationRugOffsetY,
      );
    })
    .toBe(true);
  const after = await readPerformanceDiagnostics(page);
  expect(after?.runtime.backgroundDepth.nearPitch).toBe(0);
  expect(after?.runtime.backgroundDepth.midPitch).toBe(0);
  expect(after?.runtime.backgroundDepth.farPitch).toBe(0);
  expect(after?.runtime.backgroundDepth.foundationNearestPitch).toBe(0);
  expect(after?.runtime.backgroundDepth.foundationCompressedPitch).toBe(0);
  expect(after?.runtime.backgroundDepth.foundationNearestAnchorZ).toBe(
    before?.runtime.backgroundDepth.foundationNearestAnchorZ,
  );
  expect(after?.runtime.backgroundDepth.foundationRugOffsetY).not.toBe(
    before?.runtime.backgroundDepth.foundationRugOffsetY,
  );
});

test("mobile battery mode enforces its measured draw-call budget", async ({
  page,
}) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page);
  await seedPerformanceProfile(page, "battery");
  await seedAttachedFoam(page);
  await begin(page);
  await page.getByRole("button", { name: "Open game menu" }).click();
  await page.getByRole("dialog", { name: "Game menu" })
    .getByRole("button", { name: "Scale & science" })
    .click();
  await page.getByLabel("Choose a scale layer").fill("20");
  await page.getByRole("dialog", { name: "Scale and science atlas" })
    .getByRole("button", { name: "Preview in 3D" })
    .click();

  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot?.runtime.quality === "battery" &&
          snapshot.runtime.pickups.active ===
            snapshot.runtime.pickups.target &&
          snapshot.runtime.pickups.retiring === 0 &&
          snapshot.runtime.drawCalls <= snapshot.runtime.budget.maxDrawCalls;
      },
      { timeout: 30_000 },
    )
    .toBe(true);
  const battery = await readPerformanceDiagnostics(page);
  expect(battery?.runtime.quality).toBe("battery");
  expect(battery?.runtime.pickups.active).toBe(
    battery?.runtime.pickups.target,
  );
  expect(battery?.runtime.performanceProfile).toBe("battery");
  expect(battery?.runtime.adaptiveQuality).toBe(false);
  expect(battery?.runtime.representations.attachmentProxyActive).toBe(false);
  expect(
    battery?.runtime.representations.proxyPieces,
  ).toBeGreaterThan(0);
  expect(
    (battery?.runtime.drawBudget.base ?? 0) +
      (battery?.runtime.drawBudget.pipelineReserve ?? 0) +
      (battery?.runtime.drawBudget.richUsed ?? 0) +
      (battery?.runtime.representations.silhouetteDrawCalls ?? 0) +
      ((battery?.runtime.pickups.active ?? 0) > 0 ? 1 : 0),
  ).toBeLessThanOrEqual(battery?.runtime.budget.maxDrawCalls ?? 0);

  const pacingStart =
    (await readPerformanceDiagnostics(page))?.phases.frame?.count ?? 0;
  await page.waitForTimeout(1_500);
  const pacingEnd =
    (await readPerformanceDiagnostics(page))?.phases.frame?.count ?? 0;
  expect(pacingEnd - pacingStart).toBeGreaterThan(0);
  expect(pacingEnd - pacingStart).toBeLessThanOrEqual(50);

  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  const afterResize = await readPerformanceDiagnostics(page);
  expect(afterResize?.runtime.quality).toBe("battery");
  expect(afterResize?.runtime.adaptiveQuality).toBe(false);

  const selected = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (eraIndex: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(21);
  });
  expect(selected).toBe(21);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return Boolean(
          snapshot &&
            snapshot.runtime.era === 21 &&
            snapshot.runtime.quality === "battery" &&
            snapshot.runtime.adaptiveQuality === false &&
            snapshot.runtime.pickups.current ===
              snapshot.runtime.pickups.target &&
            snapshot.runtime.pickups.queued === 0 &&
            snapshot.runtime.pickups.retiring === 0,
        );
      },
      { timeout: 30_000 },
    )
    .toBe(true);
  const settled = await readPerformanceDiagnostics(page);
  const stableRepresentations = {
    richPickups: settled?.runtime.representations.richPickups,
    simplePickups: settled?.runtime.representations.simplePickups,
    silhouetteDrawCalls:
      settled?.runtime.representations.silhouetteDrawCalls,
    silhouetteBadgeInstances:
      settled?.runtime.representations.silhouetteBadgeInstances,
    genericPickups: settled?.runtime.representations.genericPickups,
    attachments: settled?.runtime.representations.attachments,
    visibleAttachments:
      settled?.runtime.representations.visibleAttachments,
    attachmentProxyActive:
      settled?.runtime.representations.attachmentProxyActive,
  };
  expect(stableRepresentations.silhouetteDrawCalls).toBeGreaterThan(0);
  expect(stableRepresentations.silhouetteBadgeInstances).toBe(0);
  expect(stableRepresentations.genericPickups).toBe(0);
  const stableWorldGeneration = settled?.runtime.worldGeneration;
  await page.waitForTimeout(5_500);
  const afterAnotherQualityWindow = await readPerformanceDiagnostics(page);
  expect(afterAnotherQualityWindow?.runtime.quality).toBe("battery");
  expect(afterAnotherQualityWindow?.runtime.adaptiveQuality).toBe(false);
  expect(afterAnotherQualityWindow?.runtime.worldGeneration).toBe(
    stableWorldGeneration,
  );
  expect({
    richPickups:
      afterAnotherQualityWindow?.runtime.representations.richPickups,
    simplePickups:
      afterAnotherQualityWindow?.runtime.representations.simplePickups,
    silhouetteDrawCalls:
      afterAnotherQualityWindow?.runtime.representations.silhouetteDrawCalls,
    silhouetteBadgeInstances:
      afterAnotherQualityWindow?.runtime.representations
        .silhouetteBadgeInstances,
    genericPickups:
      afterAnotherQualityWindow?.runtime.representations.genericPickups,
    attachments: afterAnotherQualityWindow?.runtime.representations.attachments,
    visibleAttachments:
      afterAnotherQualityWindow?.runtime.representations.visibleAttachments,
    attachmentProxyActive:
      afterAnotherQualityWindow?.runtime.representations
        .attachmentProxyActive,
  }).toEqual(stableRepresentations);
});

test("battery draw budgeting covers every authored era", async ({ page }) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "battery");
  await begin(page);

  for (let era = 0; era < 34; era += 1) {
    const before = await readPerformanceDiagnostics(page);
    if (before?.runtime.era !== era) {
      const selected = await page.evaluate((index) => {
        const debugWindow = window as typeof window & {
          __QUARKATAMARI_PERFORMANCE__?: {
            previewEra: (eraIndex: number) => number;
          };
        };
        return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(index);
      }, era);
      expect(selected).toBe(era);
    }

    await expect
      .poll(
        async () => {
          const snapshot = await readPerformanceDiagnostics(page);
          const worldReady =
            snapshot?.runtime.era === era &&
            (before?.runtime.era === era ||
              (snapshot?.runtime.worldGeneration ?? 0) >
                (before?.runtime.worldGeneration ?? 0));
          return Boolean(
            worldReady &&
              snapshot?.runtime.quality === "battery" &&
              snapshot.runtime.pickups.current ===
                snapshot.runtime.pickups.target &&
              snapshot.runtime.pickups.queued === 0 &&
              snapshot.runtime.drawCalls <=
                snapshot.runtime.budget.maxDrawCalls,
          );
        },
        { message: `era ${era} did not settle within its battery budget`, timeout: 30_000 },
      )
      .toBe(true);

    const snapshot = await readPerformanceDiagnostics(page);
    expect(snapshot?.runtime.drawCalls).toBeLessThanOrEqual(
      snapshot?.runtime.budget.maxDrawCalls ?? 0,
    );
    expect(
      snapshot?.runtime.triangles,
      `era ${era} exceeded its battery triangle budget`,
    ).toBeLessThanOrEqual(snapshot?.runtime.budget.maxTriangles ?? 0);
    expect(
      snapshot?.runtime.drawBudget.environmentSuppressed,
      `era ${era} hid its active environment to meet the battery budget`,
    ).toBe(false);
    expect(
      snapshot?.runtime.drawBudget.substrateSuppressed,
      `era ${era} hid its retained substrate to meet the battery budget`,
    ).toBe(false);
    expect(
      snapshot?.runtime.drawBudget.richUsed,
      `era ${era} exceeded its allocated rich-detail budget`,
    ).toBeLessThanOrEqual(
      snapshot?.runtime.drawBudget.richBudget ?? 0,
    );
  }

  const finalSnapshot = await readPerformanceDiagnostics(page);
  expect(
    finalSnapshot?.phases["substrate-rebuild"]?.max,
    "a semantic-rug rebuild regressed into a visible main-thread hitch",
  ).toBeLessThan(25);
});

test("dense pickup bursts stay pooled inside the battery draw budget", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "battery");
  await begin(page);
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.phases.frame?.count ?? 0,
      { timeout: 15_000 },
    )
    .toBeGreaterThanOrEqual(10);
  const beforeBursts = await readPerformanceDiagnostics(page);

  const activeBursts = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        emitPickupBursts: (count: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.emitPickupBursts(100);
  });
  expect(activeBursts).toBe(12);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.phases.frame.count ?? 0,
      { timeout: 15_000 },
    )
    .toBeGreaterThan(beforeBursts?.phases.frame.count ?? 0);

  const afterBursts = await readPerformanceDiagnostics(page);
  expect(afterBursts?.runtime.bursts.active).toBeLessThanOrEqual(
    afterBursts?.runtime.bursts.limit ?? 0,
  );
  expect(afterBursts?.runtime.drawCalls).toBeLessThanOrEqual(
    afterBursts?.runtime.budget.maxDrawCalls ?? 0,
  );
});

test("performance diagnostics capture a repeatable complex-scene baseline", async ({
  page,
}, testInfo) => {
  test.setTimeout(90_000);
  await enablePerformanceDiagnostics(page, "battery");
  await begin(page);
  await page.getByRole("button", { name: "Open scale and science atlas" }).click();
  await page.getByLabel("Choose a scale layer").fill("20");
  await page.getByRole("dialog", { name: "Scale and science atlas" })
    .getByRole("button", { name: "Preview in 3D" })
    .click();

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.phases.frame?.count ?? 0,
      { timeout: 30_000 },
    )
    .toBeGreaterThanOrEqual(60);

  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot &&
          snapshot.runtime.pickups.active ===
            snapshot.runtime.pickups.target &&
          snapshot.runtime.pickups.queued === 0
          ? snapshot
          : null;
      },
      { timeout: 30_000 },
    )
    .toMatchObject({
      runtime: {
        pickups: {
          active: expect.any(Number),
          queued: expect.any(Number),
          target: expect.any(Number),
        },
      },
      phases: {
        frame: { count: expect.any(Number) },
        "frame-interval": { count: expect.any(Number) },
        simulation: { count: expect.any(Number) },
        spawning: { count: expect.any(Number) },
        "pickup-lod": { count: expect.any(Number) },
        "world-rebuild": { count: expect.any(Number) },
        "substrate-rebuild": { count: expect.any(Number) },
        "ground-texture": { count: expect.any(Number) },
        "render-submit": { count: expect.any(Number) },
      },
    });

  const diagnostics = await readPerformanceDiagnostics(page);
  expect(diagnostics).toBeDefined();
  expect(diagnostics?.runtime.pickups.active).toBe(
    diagnostics?.runtime.pickups.target,
  );
  expect(diagnostics?.runtime.pickups.queued).toBe(0);
  expect(diagnostics?.runtime.pickups.maxSpawnedPerFrame).toBeLessThanOrEqual(
    diagnostics?.runtime.pickups.maxPerFrame ?? 0,
  );
  for (const summary of Object.values(diagnostics?.phases ?? {})) {
    expect(summary.count).toBeGreaterThan(0);
    expect(summary.latest).toBeGreaterThanOrEqual(0);
    expect(summary.p50).toBeLessThanOrEqual(summary.p95);
    expect(summary.p95).toBeLessThanOrEqual(summary.max);
  }
  const baseline = {
    schemaVersion: 1,
    commit: process.env.GITHUB_SHA ?? null,
    project: testInfo.project.name,
    viewport: page.viewportSize(),
    snapshot: diagnostics,
  };
  console.info(
    "QUARKATAMARI_PERFORMANCE_BASELINE",
    JSON.stringify(baseline),
  );
  const baselinePath = testInfo.outputPath("performance-baseline.json");
  await mkdir(testInfo.outputDir, { recursive: true });
  await writeFile(baselinePath, JSON.stringify(baseline, null, 2));
  await testInfo.attach("performance-baseline.json", {
    path: baselinePath,
    contentType: "application/json",
  });

  const depletion = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        removePickups: (count: number) => {
          removed: number;
          active: number;
          queued: number;
        };
      };
    };
    return (
      debugWindow.__QUARKATAMARI_PERFORMANCE__?.removePickups(12) ?? {
        removed: 0,
        active: 0,
        queued: 0,
      }
    );
  });
  expect(depletion.removed).toBe(12);
  expect(depletion.active).toBe(
    (diagnostics?.runtime.pickups.target ?? 0) - depletion.removed,
  );
  expect(depletion.queued).toBe(depletion.removed);

  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              active: snapshot.runtime.pickups.active,
              queued: snapshot.runtime.pickups.queued,
            }
          : null;
      },
      { timeout: 30_000 },
    )
    .toEqual({
      active: diagnostics?.runtime.pickups.target,
      queued: 0,
    });
  const replenished = await readPerformanceDiagnostics(page);
  expect(replenished?.runtime.pickups.totalSpawned).toBeGreaterThanOrEqual(
    (diagnostics?.runtime.pickups.totalSpawned ?? 0) + depletion.removed,
  );
});

test("long game crosses a layer without a skip animation or size pop", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedAttachedFoam(page);
  await begin(page, "Long game");
  await expect
    .poll(
      async () => (await readPerformanceDiagnostics(page))?.runtime.era,
      { timeout: 15_000 },
    )
    .toBe(0);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? snapshot.runtime.player.cameraDistance / snapshot.runtime.radius
          : 0;
      },
      { timeout: 15_000 },
    )
    .toBeGreaterThan(12);
  const debugLens = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        setLens: (value: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.setLens(32) ?? 0;
  });
  expect(debugLens).toBe(32);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              playerIsDistant:
                snapshot.runtime.player.projectedDiameter < 9,
              mashStillReadsLarge:
                snapshot.runtime.representations.effectiveRadius >
                snapshot.runtime.representations.contactCoreRadius * 1.6,
              attachmentsStayAuthored:
                !snapshot.runtime.representations.attachmentProxyActive,
            }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({
      playerIsDistant: true,
      mashStillReadsLarge: true,
      attachmentsStayAuthored: true,
    });
  const expectedCameraRatio = debugLens * Math.hypot(6.05, 10.6);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        if (!snapshot || snapshot.runtime.radius <= 0) {
          return Number.POSITIVE_INFINITY;
        }
        return Math.abs(
          snapshot.runtime.player.cameraDistance / snapshot.runtime.radius -
            expectedCameraRatio,
        ) / expectedCameraRatio;
      },
      { timeout: 10_000 },
    )
    .toBeLessThan(0.005);

  const before = await readPerformanceDiagnostics(page);
  const initialProjectedDiameter =
    before?.runtime.player.projectedDiameter ?? 0;
  expect(initialProjectedDiameter).toBeGreaterThan(0);
  const initialAttachmentScale =
    before?.runtime.representations.attachmentScale ?? 0;
  const initialAttachmentDistance =
    before?.runtime.representations.attachmentDistance ?? 0;
  expect(initialAttachmentScale).toBeGreaterThan(0);
  expect(initialAttachmentDistance).toBeGreaterThan(0);

  const boundary = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        completeLayer: () => boolean;
        snapshot: () => PerformanceSnapshot;
      };
    };
    const diagnostics = debugWindow.__QUARKATAMARI_PERFORMANCE__;
    return {
      triggered: diagnostics?.completeLayer() ?? false,
      snapshot: diagnostics?.snapshot() ?? null,
    };
  });
  expect(boundary.triggered).toBe(true);
  expect(boundary.snapshot?.runtime.mode).toBe("journey");
  expect(boundary.snapshot?.runtime.transitionActive).toBe(false);
  const boundaryRadius = boundary.snapshot?.runtime.radius ?? 0;

  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              era: snapshot.runtime.era,
              transition: snapshot.runtime.transitionActive,
              playerScale: snapshot.runtime.playerScale,
              worldScale: snapshot.runtime.worldScale,
            }
          : null;
      },
      { timeout: 10_000 },
    )
    .toEqual({
      era: 1,
      transition: false,
      playerScale: 1,
      worldScale: 1,
    });
  const crossed = await readPerformanceDiagnostics(page);
  expect(crossed?.runtime.radius).toBeLessThan(boundaryRadius);
  expect(crossed?.runtime.worldGeneration).toBe(
    (boundary.snapshot?.runtime.worldGeneration ?? 0) + 1,
  );
  const expectedRebase = (crossed?.runtime.radius ?? 0) / boundaryRadius;
  expect(
    (crossed?.runtime.representations.attachmentScale ?? 0) /
      initialAttachmentScale,
  ).toBeCloseTo(expectedRebase, 5);
  expect(
    (crossed?.runtime.representations.attachmentDistance ?? 0) /
      initialAttachmentDistance,
  ).toBeCloseTo(expectedRebase, 5);
  expect(crossed?.runtime.representations.attachments).toBe(1);
  expect(crossed?.runtime.pickups.resident).toBe(0);
  expect(crossed?.runtime.world.foundationNearest).toBe(
    "theory-playground",
  );
  expect(crossed?.runtime.backgroundDepth.foundationNearestGrounded).toBe(
    true,
  );
  expect(crossed?.runtime.backgroundDepth.foundationRugVisible).toBe(true);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              extended:
                snapshot.runtime.representations.effectiveRadius >
                snapshot.runtime.representations.contactCoreRadius * 1.2,
              physical:
                snapshot.runtime.representations.contactProxyCount === 1,
              proxy:
                snapshot.runtime.representations.attachmentProxyActive,
            }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({ extended: true, physical: true, proxy: false });
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups
          .deferredDisposals,
      { timeout: 10_000 },
    )
    .toBe(0);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? Math.abs(
              snapshot.runtime.player.projectedDiameter -
                initialProjectedDiameter,
            ) / initialProjectedDiameter
          : Number.POSITIVE_INFINITY;
      },
      { timeout: 10_000 },
    )
    .toBeLessThan(0.03);
});

for (const mode of ["Long game", "Learning tour"] as const) {
  test(`a fresh ${mode.toLowerCase()} reaches its first grow within a dozen finds`, async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await enablePerformanceDiagnostics(page, "balanced");
    await begin(page, mode);
    await expect
      .poll(
        async () => (await readPerformanceDiagnostics(page))?.runtime.era,
        { timeout: 15_000 },
      )
      .toBe(0);

    // The fit cue: something collectible sits near a fresh spawn.
    await expect
      .poll(
        async () =>
          (await readPerformanceDiagnostics(page))?.runtime.fitCues?.active ?? 0,
        { timeout: 20_000 },
      )
      .toBeGreaterThan(0);

    let finds = 0;
    while (finds < 12) {
      await expect
        .poll(
          () =>
            page.evaluate(
              () =>
                (
                  window as typeof window & {
                    __QUARKATAMARI_PERFORMANCE__?: {
                      collectCurrentPickup: () => string | null;
                    };
                  }
                ).__QUARKATAMARI_PERFORMANCE__?.collectCurrentPickup() ?? null,
            ),
          { timeout: 15_000 },
        )
        .not.toBeNull();
      finds += 1;
      const runtime = (await readPerformanceDiagnostics(page))?.runtime;
      if (runtime?.readyToGrow) break;
    }
    const runtime = (await readPerformanceDiagnostics(page))?.runtime;
    expect(runtime, `${finds} finds`).toMatchObject({
      era: 0,
      progress: 1,
      readyToGrow: true,
    });
    expect(finds).toBeGreaterThanOrEqual(8);
    await expect(page.getByTestId("grow-layer")).toBeVisible();
  });
}

test("a ready scale waits for the player and remains collectible", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedReadyJourney(page);
  await begin(page, "Long game");

  const grow = page.getByTestId("grow-layer");
  await expect(grow).toBeVisible();
  await expect(grow).toContainText("Scale ready");
  await expect(grow).toContainText("Grow to Particle Probe Frontier");
  await expect
    .poll(async () => {
      const runtime = (await readPerformanceDiagnostics(page))?.runtime;
      return runtime
        ? {
            era: runtime.era,
            progress: runtime.progress,
            ready: runtime.readyToGrow,
          }
        : null;
    })
    .toEqual({ era: 0, progress: 1, ready: true });

  await page.waitForTimeout(1_200);
  expect((await readPerformanceDiagnostics(page))?.runtime.era).toBe(0);

  const collected = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          collectCurrentPickup: () => string | null;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.collectCurrentPickup() ?? null;
  });
  expect(collected).not.toBeNull();
  await expect(page.locator(".achievement-unlock")).toBeVisible();
  await expect(page.locator(".achievement-unlock")).toContainText(
    /First Find|One of One/,
  );
  await expect
    .poll(async () => {
      const runtime = (await readPerformanceDiagnostics(page))?.runtime;
      return runtime
        ? {
            era: runtime.era,
            progress: runtime.progress,
            ready: runtime.readyToGrow,
            picked: runtime.picked,
          }
        : null;
    }, { timeout: 10_000 })
    .toEqual({ era: 0, progress: 1, ready: true, picked: 1 });

  await expect(page.locator(".fact-card")).toHaveCount(0, {
    timeout: 7_000,
  });
  await expect(grow).toBeVisible();
  await grow.click();
  await expect
    .poll(async () => {
      const runtime = (await readPerformanceDiagnostics(page))?.runtime;
      return runtime
        ? {
            era: runtime.era,
            progress: runtime.progress,
            ready: runtime.readyToGrow,
            transition: runtime.transitionActive,
          }
        : null;
    }, { timeout: 10_000 })
    .toEqual({ era: 1, progress: 0, ready: false, transition: false });
  await expect(grow).toHaveCount(0);
});

test("a scale-crossing landmark keeps its fact, readiness, and every achievement", async ({
  page,
}) => {
  test.setTimeout(75_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedAlmostReadyJourney(page, "moon-scale");
  await begin(page, "Long game");

  const collected = await expect
    .poll(
      async () =>
        page.evaluate(() => {
          const diagnostics = (
            window as typeof window & {
              __QUARKATAMARI_PERFORMANCE__?: {
                collectSingletonPickup: () => string | null;
              };
            }
          ).__QUARKATAMARI_PERFORMANCE__;
          return diagnostics?.collectSingletonPickup() ?? null;
        }),
      { timeout: 20_000 },
    )
    .not.toBeNull();
  void collected;

  const fact = page.locator(".fact-card");
  await expect(fact).toBeVisible();
  await expect(fact.locator(".scale-ready-unlock")).toContainText(
    /Moon Scale is ready/i,
  );
  await expect(fact.locator(".achievement-unlock")).toContainText(
    "First Find",
  );
  await expect(fact.locator(".achievement-unlock")).toContainText(
    "One of One",
  );
  await expect(page.getByTestId("grow-layer")).toBeVisible();
  await expect
    .poll(async () => {
      const runtime = (await readPerformanceDiagnostics(page))?.runtime;
      return runtime
        ? { progress: runtime.progress, ready: runtime.readyToGrow, picked: runtime.picked }
        : null;
    })
    .toEqual({ progress: 1, ready: true, picked: 1 });
});

test("one-of-one landmarks never duplicate or respawn after collection", async ({
  page,
}) => {
  test.setTimeout(75_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLearningEra(page, "planetary-pantry", 25);
  await begin(page);

  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        if (!runtime || runtime.pickups.queued > 0) return [];
        return runtime.pickups.singletonIds;
      },
      { timeout: 30_000 },
    )
    .toHaveLength(4);
  const before = (await readPerformanceDiagnostics(page))?.runtime.pickups
    .singletonIds ?? [];
  expect(new Set(before).size).toBe(before.length);

  const retiredId = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          retireSingletonPickup: () => string | null;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.retireSingletonPickup() ?? null;
  });
  expect(retiredId).not.toBeNull();
  await expect
    .poll(
      async () => {
        const pickups = (await readPerformanceDiagnostics(page))?.runtime
          .pickups;
        return pickups
          ? {
              queued: pickups.queued,
              retiring: pickups.retiring,
              retiredCopies: pickups.singletonIds.filter(
                (id) => id === retiredId,
              ).length,
              unique:
                new Set(pickups.singletonIds).size ===
                pickups.singletonIds.length,
            }
          : null;
      },
      { timeout: 10_000 },
    )
    .toEqual({ queued: 0, retiring: 1, retiredCopies: 1, unique: true });
  await expect
    .poll(
      async () => {
        const pickups = (await readPerformanceDiagnostics(page))?.runtime
          .pickups;
        return pickups
          ? {
              retiring: pickups.retiring,
              containsRetired: pickups.singletonIds.includes(retiredId!),
            }
          : null;
      },
      { timeout: 10_000 },
    )
    .toEqual({ retiring: 0, containsRetired: false });
  await page.evaluate(() => {
    (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          removePickups: (count: number) => unknown;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__?.removePickups(12);
  });
  await expect
    .poll(
      async () => {
        const pickups = (await readPerformanceDiagnostics(page))?.runtime
          .pickups;
        return pickups?.queued === 0 && pickups.singletonIds.includes(retiredId!)
          ? pickups.singletonIds
          : [];
      },
      { timeout: 20_000 },
    )
    .toContain(retiredId!);

  const collectedId = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          collectSingletonPickup: () => string | null;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.collectSingletonPickup() ?? null;
  });
  expect(collectedId).not.toBeNull();
  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? {
              queued: runtime.pickups.queued,
              containsCollected: runtime.pickups.singletonIds.includes(
                collectedId!,
              ),
              unique:
                new Set(runtime.pickups.singletonIds).size ===
                runtime.pickups.singletonIds.length,
            }
          : null;
      },
      { timeout: 20_000 },
    )
    .toEqual({ queued: 0, containsCollected: false, unique: true });

  await page.getByRole("button", { name: "Open game menu" }).click();
  await expect
    .poll(() =>
      page.evaluate((expectedId) => {
        const save = JSON.parse(
          localStorage.getItem("everything-roll-save-v4") ?? "null",
        );
        return save?.collection?.some(
          (entry: { curioId?: string; count?: number }) =>
            entry.curioId === expectedId && (entry.count ?? 0) > 0,
        ) ?? false;
      }, collectedId!),
    )
    .toBe(true);
  await page.reload();
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        if (
          !runtime ||
          runtime.pickups.queued > 0 ||
          runtime.pickups.current < runtime.pickups.target
        ) {
          return null;
        }
        const collection = await page.evaluate(() => {
          const save = JSON.parse(
            localStorage.getItem("everything-roll-save-v4") ?? "null",
          );
          return save?.collection ?? [];
        });
        return {
          era: runtime.era,
          containsCollected: runtime.pickups.singletonIds.includes(
            collectedId!,
          ),
          saved: collection.some(
            (entry: { curioId?: string; count?: number }) =>
              entry.curioId === collectedId && (entry.count ?? 0) > 0,
          ),
        };
      },
      { timeout: 30_000 },
    )
    .toEqual({ era: 25, containsCollected: false, saved: true });
});

test("the optical lens resolves only reached layers and leaves the origin empty", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page, "balanced");
  await begin(page);

  const setLens = (value: number) =>
    page.evaluate((nextLens) => {
      const debugWindow = window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          setLens: (lens: number) => number;
        };
      };
      return debugWindow.__QUARKATAMARI_PERFORMANCE__?.setLens(nextLens);
    }, value);

  expect(await setLens(8)).toBe(8);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return snapshot
        ? {
            era: snapshot.runtime.era,
            viewScale: snapshot.runtime.world.semanticViewScale,
            foundations: snapshot.runtime.world.foundationLayers,
            groundVisible: snapshot.runtime.world.groundVisible,
            substrateChildren: snapshot.runtime.world.substrateChildren,
            authored: snapshot.runtime.world.substrateAuthoredInstances,
            generic: snapshot.runtime.world.substrateGenericInstances,
            renderedAuthored:
              snapshot.runtime.world.substrateRenderedAuthoredInstances,
            renderedGeneric:
              snapshot.runtime.world.substrateRenderedGenericInstances,
          }
        : null;
    })
    .toEqual({
      era: 0,
      viewScale: 0,
      foundations: [],
      groundVisible: false,
      substrateChildren: 0,
      authored: 0,
      generic: 0,
      renderedAuthored: 0,
      renderedGeneric: 0,
    });
  await expect(page.locator(".lens-control span")).toContainText(
    "no prior fabric",
  );

  const previewed = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (index: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(10);
  });
  expect(previewed).toBe(10);
  await expect
    .poll(
      async () => (await readPerformanceDiagnostics(page))?.runtime.era,
    )
    .toBe(10);
  expect(await setLens(8)).toBe(8);
  await expect
    .poll(async () => {
      const world = (await readPerformanceDiagnostics(page))?.runtime.world;
      return world
        ? {
            viewScale: world.semanticViewScale,
            foundations: world.foundationLayers,
          }
        : null;
    })
    .toEqual({
      viewScale: 10,
      foundations: [9, 8, 7, 6],
    });

  expect(await setLens(1 / 256)).toBe(1 / 256);
  await expect
    .poll(async () => {
      const world = (await readPerformanceDiagnostics(page))?.runtime.world;
      return world
        ? {
            viewScale: world.semanticViewScale,
            foundations: world.foundationLayers,
          }
        : null;
    })
    .toEqual({
      viewScale: 2,
      foundations: [1, 0],
    });
});

test("the study room resolves as a finite place with anchored authored props", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await captureThreeScenes(page);
  await seedLearningEra(page, "everyday-kingdom", 16);
  await begin(page);

  const expectedAnchorIds = [
    "prop/room-chair",
    "prop/room-couch",
    "prop/room-floor-lamp",
    "prop/room-guitar",
    "prop/room-potted-plant",
    "prop/room-shoe",
  ];
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        if (snapshot?.runtime.era !== 16) return null;
        return {
          stage: snapshot.runtime.world.literalStage,
          representation: snapshot.runtime.world.representation,
          topology: snapshot.runtime.world.topology,
          sceneId: snapshot.runtime.world.sceneId,
          anchors: [...snapshot.runtime.pickups.authoredAnchorIds].sort(),
        };
      },
      { timeout: 30_000 },
    )
    .toEqual({
      stage: "room",
      representation: "literal-object-place",
      topology: "finite",
      sceneId: "microscope-study-room",
      anchors: expectedAnchorIds,
    });

  const settled = await readPerformanceDiagnostics(page);
  const authoredForms = Object.fromEntries(
    (settled?.runtime.pickups.authoredForms ?? []).map((entry) => [
      entry.anchorId,
      entry.form,
    ]),
  );
  expect(authoredForms).toMatchObject({
    "prop/room-shoe": "shoe",
    "prop/room-chair": "chair",
    "prop/room-couch": "couch",
    "prop/room-floor-lamp": "lamp",
    "prop/room-guitar": "guitar",
    "prop/room-potted-plant": "potted-plant",
  });
  expect(
    new Set(
      (settled?.runtime.pickups.authoredForms ?? []).map(
        ({ x, z }) => `${x.toFixed(2)}:${z.toFixed(2)}`,
      ),
    ).size,
  ).toBe(expectedAnchorIds.length);
  expect(settled?.runtime.representations.silhouetteBadgeInstances).toBe(0);
  expect(settled?.runtime.pickups.outsidePlayable).toBe(0);
  expect(settled?.runtime.backgroundDepth.foundationOverlayVisible).toBe(false);
  expect(settled?.runtime.world.groundVisible).toBe(false);
  expect(settled?.runtime.world.foundationMappedSurfaces).toBeGreaterThan(0);
  expect(settled?.runtime.world.literalPlayableRegions).toBeGreaterThan(1);
  expect(settled?.runtime.world.substrateRenderedAuthoredInstances).toBe(0);
  expect(settled?.runtime.world.substrateRenderedGenericInstances).toBe(0);

  const literalTextureOffset = {
    x: settled!.runtime.backgroundDepth.literalFoundationOffsetX,
    y: settled!.runtime.backgroundDepth.literalFoundationOffsetY,
  };
  await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          setPlayerPosition: (x: number, z: number) => unknown;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    diagnostics?.setPlayerPosition(2, -6);
  });
  await page.waitForTimeout(100);
  const moved = await readPerformanceDiagnostics(page);
  expect({
    x: moved?.runtime.backgroundDepth.literalFoundationOffsetX,
    y: moved?.runtime.backgroundDepth.literalFoundationOffsetY,
  }).toEqual(literalTextureOffset);

  const architecture = await page.evaluate(() => {
    const scenes = (
      window as typeof window & {
        __QUARKATAMARI_SCENES__?: Array<{
          traverse: (visit: (object: Record<string, any>) => void) => void;
        }>;
      }
    ).__QUARKATAMARI_SCENES__ ?? [];
    const names = new Set<string>();
    for (const scene of scenes) {
      scene.traverse((object) => {
        if (object.isMesh && String(object.name).startsWith("literal:")) {
          names.add(String(object.name));
        }
      });
    }
    return [...names].sort();
  });
  expect(architecture).toEqual(
    expect.arrayContaining([
      "literal:architecture/room-floor",
      "literal:architecture/room-wall-west",
      "literal:architecture/room-wall-east",
      "literal:architecture/forward-wall-west",
      "literal:architecture/forward-wall-east",
      "literal:architecture/porch-deck",
      "literal:architecture/yard-ground",
    ]),
  );
});

test("room growth keeps oversized previews out of the chase camera", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLearningEra(page, "room-scale", 17);
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.queued,
      { timeout: 30_000 },
    )
    .toBe(0);

  const collected = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          collectCurrentPickup: () => string | null;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return Array.from({ length: 8 }, () =>
      diagnostics?.collectCurrentPickup() ?? null,
    );
  });
  expect(collected.every(Boolean)).toBe(true);

  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? {
              picked: runtime.picked,
              stage: runtime.world.literalStage,
              cameraSupported:
                runtime.player.cameraLiteralPlayableClearance >= 0.39,
              blockersPresent:
                runtime.backgroundDepth.transitionIncomingPickups > 0 &&
                Number.isFinite(runtime.pickups.oversizedCameraClearance),
              blockersClear:
                runtime.pickups.oversizedCameraClearance >= 0.79,
            }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({
      picked: 8,
      stage: "room",
      cameraSupported: true,
      blockersPresent: true,
      blockersClear: true,
  });
});

test("granule blocker planning refuses to trap a lumpy compound body", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLumpyGranuleBody(page);
  await begin(page);

  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? {
              queued: runtime.pickups.queued,
              populationReady:
                runtime.pickups.active >= runtime.pickups.target,
            }
          : null;
      },
      { timeout: 30_000 },
    )
    .toEqual({ queued: 0, populationReady: true });

  const runtime = (await readPerformanceDiagnostics(page))?.runtime;
  expect(runtime?.world.literalStage).toBe("tabletop");
  expect(runtime?.representations.compoundNavigationRadius).toBeGreaterThan(8);
  // The attachment makes every pickup small relative to the rendered mash.
  // This finite plate cannot fit that body plus a next-era preview and a full
  // passage, so the optional blocker must be omitted instead of trapping it.
  expect(runtime?.pickups.lodLargePickups).toBe(0);
  expect(runtime?.pickups.semanticBlockers).toBe(0);
  expect(runtime?.pickups.semanticBlockerPairClearance).toBe(Infinity);
  expect(runtime?.pickups.semanticBlockerPlayableClearance).toBe(Infinity);
});

test("periodic worlds omit unsafe blockers without starving directional refills", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLongPeriodicBody(page);
  await begin(page);

  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? {
              queued: runtime.pickups.queued,
              populationReady:
                runtime.pickups.active >= runtime.pickups.target,
            }
          : null;
      },
      { timeout: 30_000 },
    )
    .toEqual({ queued: 0, populationReady: true });

  const runtime = (await readPerformanceDiagnostics(page))?.runtime;
  expect(runtime?.world.topology).toBe("tiled");
  expect(runtime?.representations.compoundNavigationRadius).toBeGreaterThan(48);
  expect(runtime?.pickups.semanticBlockers).toBe(0);
  expect(runtime?.pickups.semanticBlockerPlannedNavigationRadius).toBe(Infinity);
  expect(runtime?.pickups.current).toBeGreaterThanOrEqual(
    runtime?.pickups.target ?? Infinity,
  );
});

test("rolling into an authored room prop attaches it and reload restores one identity", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLearningEra(page, "everyday-kingdom", 16);
  await begin(page);

  const shoeAnchorId = "prop/room-shoe";
  const shoeCurioId = "everyday-kingdom/shoe";
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.authoredForms
          .some(({ anchorId }) => anchorId === shoeAnchorId) ?? false,
      { timeout: 30_000 },
    )
    .toBe(true);

  const before = await readPerformanceDiagnostics(page);
  const shoe = before?.runtime.pickups.authoredForms.find(
    ({ anchorId }) => anchorId === shoeAnchorId,
  );
  expect(shoe).toBeDefined();
  const approachDistance = Math.max(
    3.5,
    (before?.runtime.radius ?? 0) + 2.4,
  );
  const positioned = await page.evaluate(
    ({ x, z }) => {
      const diagnostics = (
        window as typeof window & {
          __QUARKATAMARI_PERFORMANCE__?: {
            setPlayerPosition: (
              nextX: number,
              nextZ: number,
            ) => { x: number; z: number };
          };
        }
      ).__QUARKATAMARI_PERFORMANCE__;
      return diagnostics?.setPlayerPosition(x, z) ?? null;
    },
    { x: shoe!.x, z: shoe!.z + approachDistance },
  );
  expect(positioned).not.toBeNull();
  await page.waitForTimeout(450);
  const separated = (await readPerformanceDiagnostics(page))?.runtime;
  expect(separated?.pickups.authoredAnchorIds).toContain(shoeAnchorId);
  expect(separated?.representations.attachmentIds).not.toContain(shoeCurioId);
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });

  await page.keyboard.down("w");
  try {
    await expect
      .poll(
        async () => {
          const snapshot = await readPerformanceDiagnostics(page);
          return snapshot?.runtime.representations.attachmentIds.includes(
            shoeCurioId,
          ) ?? false;
        },
        { timeout: 15_000 },
      )
      .toBe(true);
  } finally {
    await page.keyboard.up("w");
  }

  await page.waitForTimeout(350);
  await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          snapshot: () => PerformanceSnapshot;
          setPlayerPosition: (x: number, z: number) => unknown;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    const player = diagnostics?.snapshot().runtime.player;
    if (player) diagnostics?.setPlayerPosition(player.x, player.z);
  });
  await page.waitForTimeout(100);
  const afterContact = await readPerformanceDiagnostics(page);
  expect(
    Math.hypot(
      (afterContact?.runtime.player.x ?? positioned!.x) - positioned!.x,
      (afterContact?.runtime.player.z ?? positioned!.z) - positioned!.z,
    ),
  ).toBeGreaterThan(0.25);
  expect(afterContact?.runtime.pickups.authoredAnchorIds).not.toContain(
    shoeAnchorId,
  );
  expect(afterContact?.runtime.representations.attachmentDistances).toEqual(
    expect.arrayContaining([expect.any(Number)]),
  );
  expect(afterContact?.runtime.representations.contactProxyCount).toBeGreaterThan(
    0,
  );
  expect(afterContact?.runtime.player.groundSupportRadius).toBeGreaterThanOrEqual(
    afterContact?.runtime.representations.contactCoreRadius ?? Infinity,
  );
  expect(afterContact?.runtime.player.y).toBeCloseTo(
    (afterContact?.runtime.player.surfaceY ?? 0) +
      (afterContact?.runtime.player.groundSupportRadius ?? 0),
    4,
  );
  const literalSceneOrigin = afterContact?.runtime.world.literalSceneOrigin;
  expect(literalSceneOrigin).not.toBeNull();

  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const persisted = await page.evaluate((curioId) => {
    const save = JSON.parse(
      localStorage.getItem("everything-roll-save-v4") ?? "{}",
    );
    return {
      mashCount: (save.mash ?? []).filter(
        (record: { curioId?: string }) => record.curioId === curioId,
      ).length,
      collectionCount:
        (save.collection ?? []).find(
          (entry: { curioId?: string }) => entry.curioId === curioId,
        )?.count ?? 0,
      literalSceneOrigin: save.literalSceneOrigin ?? null,
      rollQuaternion: save.rollQuaternion ?? null,
    };
  }, shoeCurioId);
  expect({
    mashCount: persisted.mashCount,
    collectionCount: persisted.collectionCount,
    literalSceneOrigin: persisted.literalSceneOrigin,
  }).toEqual({
    mashCount: 1,
    collectionCount: 1,
    literalSceneOrigin,
  });
  expect(
    Math.abs(
      persisted.rollQuaternion.reduce(
        (sum: number, value: number, index: number) =>
          sum +
          value * (afterContact?.runtime.player.rollQuaternion[index] ?? 0),
        0,
      ),
    ),
  ).toBeGreaterThan(0.9999);

  await page.reload();
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.queued,
      { timeout: 30_000 },
    )
    .toBe(0);
  const restored = (await readPerformanceDiagnostics(page))?.runtime;
  expect(restored).toBeDefined();
  expect(restored!.world.literalSceneOrigin).toEqual(literalSceneOrigin);
  const orientationDot = Math.abs(
    restored!.player.rollQuaternion.reduce(
      (sum, value, index) =>
        sum + value * (afterContact?.runtime.player.rollQuaternion[index] ?? 0),
      0,
    ),
  );
  expect(orientationDot).toBeGreaterThan(0.9999);
  expect(restored!.player.groundSupportRadius).toBeCloseTo(
    afterContact!.runtime.player.groundSupportRadius,
    2,
  );
  expect(restored!.player.y).toBeCloseTo(
    restored!.player.surfaceY + restored!.player.groundSupportRadius,
    4,
  );
  expect({
    attachmentCopies: restored!.representations.attachmentIds.filter(
      (id) => id === shoeCurioId,
    ).length,
    anchorRespawned:
      restored!.pickups.authoredAnchorIds.includes(shoeAnchorId),
  }).toEqual({ attachmentCopies: 1, anchorRespawned: false });
});

test("released v3.7 shell saves migrate once into a centered aggregate", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedAttachedFoam(page);
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.representations
          .attachments,
      { timeout: 20_000 },
    )
    .toBe(1);
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.representations
          .seedVisible,
      { timeout: 20_000 },
    )
    .toBe(false);
  const migrated = (await readPerformanceDiagnostics(page))!.runtime;
  expect(migrated.representations.seedVisible).toBe(false);
  expect(
    migrated.representations.attachmentPhysicalCenterDistances[0],
  ).toBeLessThan(0.0001);
  expect(migrated.representations.attachmentDistances[0]).toBeLessThan(1);

  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const persisted = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("everything-roll-save-v4") ?? "{}"),
  );
  expect(persisted.mash[0].aggregateLayout).toBe(1);
  expect(persisted.mash[0].mergedInside).toBe(false);
  expect(persisted.mash[0].position).not.toEqual([3, 0.2, 0.1]);

  await page.reload();
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  const restored = (await readPerformanceDiagnostics(page))!.runtime;
  expect(restored.representations.attachmentDistances[0]).toBeCloseTo(
    migrated.representations.attachmentDistances[0],
    5,
  );
});

test("field attachments stay deeply glommed through growth, save, and reload", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await begin(page);
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.queued,
      { timeout: 30_000 },
    )
    .toBe(0);
  const seedRuntime = (await readPerformanceDiagnostics(page))!.runtime;
  expect(seedRuntime.representations.attachments).toBe(0);
  expect(seedRuntime.representations.contactCoreRadius).toBeCloseTo(0.11, 5);
  expect(seedRuntime.representations.seedOnly).toBe(true);
  expect(seedRuntime.representations.seedVisible).toBe(true);

  const collectCurrent = () =>
    page.evaluate(() =>
      (window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          collectCurrentPickup: () => string | null;
        };
      }).__QUARKATAMARI_PERFORMANCE__?.collectCurrentPickup() ?? null,
    );
  expect(await collectCurrent()).not.toBeNull();
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.representations
          .attachments,
    )
    .toBe(1);
  const firstRuntime = (await readPerformanceDiagnostics(page))!.runtime;
  const firstDistance = firstRuntime.representations.attachmentDistances[0] ?? 0;
  expect(firstRuntime.representations.contactCoreRadius).toBeCloseTo(0.11, 5);
  expect(firstRuntime.representations.seedOnly).toBe(false);
  expect(firstRuntime.representations.seedVisible).toBe(false);
  expect(
    firstRuntime.representations.attachmentPhysicalCenterDistances[0],
  ).toBeLessThan(0.0001);

  expect(await collectCurrent()).not.toBeNull();
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.representations
          .attachments,
    )
    .toBe(2);
  const grown = (await readPerformanceDiagnostics(page))!.runtime;
  expect(grown.representations.attachmentDistances[0]).toBeCloseTo(
    firstDistance,
    5,
  );

  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const persisted = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("everything-roll-save-v4") ?? "{}"),
  );
  expect(
    persisted.mash.every(
      (record: { mergedInside?: boolean }) => record.mergedInside === false,
    ),
  ).toBe(true);
  expect(
    persisted.mash.every(
      (record: { aggregateLayout?: number }) => record.aggregateLayout === 1,
    ),
  ).toBe(true);

  await page.reload();
  await page.getByRole("button", { name: "Play Learning Tour" }).click();
  await expect(page.locator("canvas.three-canvas")).toBeVisible({
    timeout: 30_000,
  });
  const restored = (await readPerformanceDiagnostics(page))!.runtime;
  expect(restored.representations.attachmentDistances).toHaveLength(2);
  restored.representations.attachmentDistances.forEach((distance, index) => {
    expect(distance).toBeCloseTo(
      grown.representations.attachmentDistances[index],
      5,
    );
  });
});

test("a cross-stage learning shift keeps shared literal architecture fixed", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "balanced");
  await captureThreeScenes(page);
  await seedLearningEra(page, "fiber-pollen", 11);
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.queued,
      { timeout: 30_000 },
    )
    .toBe(0);
  const before = (await readPerformanceDiagnostics(page))?.runtime;
  expect(before?.world.literalStage).toBe("microscope-slide");
  expect(before?.world.literalSceneOrigin).not.toBeNull();
  expect(before?.backgroundDepth.environmentScale).toBe(1);
  expect(before?.player.surfaceY).toBeCloseTo(5.19, 3);
  expect(before?.pickups.genericCount).toBeGreaterThan(0);
  expect(Number.isFinite(before!.pickups.genericMinBaseY)).toBe(true);
  expect(before?.pickups.genericMinBaseY).toBeGreaterThan(5);
  expect(before?.world.foundationMappedSurfaces).toBe(1);
  expect(before?.backgroundDepth.foundationOverlayVisible).toBe(false);
  expect(before?.world.substrateRenderedAuthoredInstances).toBe(0);
  expect(before?.world.substrateRenderedGenericInstances).toBe(0);
  expect(
    before!.world.literalPlayableBounds!.maxX -
      before!.world.literalPlayableBounds!.minX,
  ).toBeCloseTo(32, 3);
  expect(
    before!.world.literalPlayableBounds!.maxZ -
      before!.world.literalPlayableBounds!.minZ,
  ).toBeCloseTo(28, 3);
  expect(before?.pickups.current).toBe(before?.pickups.target);
  expect(before?.pickups.outsidePlayable).toBe(0);
  expect(before?.player.cameraLiteralPlayableClearance).toBeGreaterThanOrEqual(
    0.39,
  );
  expect(before?.player.projectedDiameter).toBeLessThan(155);
  const literalOrigin = before!.world.literalSceneOrigin!;
  await page.evaluate(
    ({ x, z }) => {
      const diagnostics = (
        window as typeof window & {
          __QUARKATAMARI_PERFORMANCE__?: {
            setPlayerPosition: (nextX: number, nextZ: number) => unknown;
          };
        }
      ).__QUARKATAMARI_PERFORMANCE__;
      diagnostics?.setPlayerPosition(x, z);
    },
    { x: literalOrigin.x, z: literalOrigin.z + 12 },
  );
  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? {
              framed: runtime.player.projectedDiameter < 155,
              chaseDistance: runtime.player.cameraDistance > 12,
            }
          : null;
      },
      { timeout: 10_000 },
    )
    .toEqual({ framed: true, chaseDistance: true });
  await page.evaluate(
    ({ x, z }) => {
      const diagnostics = (
        window as typeof window & {
          __QUARKATAMARI_PERFORMANCE__?: {
            setPlayerPosition: (nextX: number, nextZ: number) => unknown;
          };
        }
      ).__QUARKATAMARI_PERFORMANCE__;
      diagnostics?.setPlayerPosition(x, z);
    },
    literalOrigin,
  );
  expect(before?.pickups.authoredAnchorIds).toEqual(
    expect.arrayContaining([
      "prop/slide-pollen",
      "prop/slide-tardigrade",
      "prop/slide-hair-fiber",
    ]),
  );
  const sharedSurfaceBefore = await readSceneObjectWorldPosition(
    page,
    "literal:architecture/study-work-surface",
  );
  const sharedSlideBefore = await readSceneObjectWorldPosition(
    page,
    "literal:architecture/glass-specimen-slide",
  );
  expect(sharedSurfaceBefore).not.toBeNull();
  expect(sharedSlideBefore).not.toBeNull();

  const triggered = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          completeLayer: () => boolean;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.completeLayer() ?? false;
  });
  expect(triggered).toBe(true);
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.transitionActive,
    )
    .toBe(true);
  await page.waitForTimeout(950);
  const during = (await readPerformanceDiagnostics(page))?.runtime;
  expect(during?.worldScale).toBeLessThan(1);
  expect(during?.backgroundDepth.environmentScale).toBe(1);

  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? { era: runtime.era, transition: runtime.transitionActive }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({ era: 12, transition: false });
  const after = (await readPerformanceDiagnostics(page))?.runtime;
  expect(after?.world.literalStage).toBe("tabletop");
  expect(after?.player.surfaceY).toBeCloseTo(5.19, 3);
  expect(after?.player.y).toBeGreaterThan(5.19);
  expect(after?.world.literalSceneOrigin).toEqual(
    before?.world.literalSceneOrigin,
  );
  expect(after?.backgroundDepth.environmentScale).toBe(1);
  expect(
    await readSceneObjectWorldPosition(
      page,
      "literal:architecture/study-work-surface",
    ),
  ).toEqual(sharedSurfaceBefore);
  expect(
    await readSceneObjectWorldPosition(
      page,
      "literal:architecture/glass-specimen-slide",
    ),
  ).toEqual(sharedSlideBefore);
});

test("the tabletop surface drops the player into a reachable fixed room", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "balanced");
  await captureThreeScenes(page);
  await seedLearningEra(page, "tabletop-trek", 15);
  await begin(page);
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups.queued,
      { timeout: 30_000 },
    )
    .toBe(0);

  await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          setPlayerPosition: (x: number, z: number) => unknown;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    diagnostics?.setPlayerPosition(0, 20);
  });
  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.player.surfaceY,
    )
    .toBeCloseTo(5.19, 3);
  const before = (await readPerformanceDiagnostics(page))!.runtime;
  expect(before.world.literalStage).toBe("tabletop");
  expect(before.player.surfaceY).toBeCloseTo(5.19, 3);
  expect(before.pickups.genericMinBaseY).toBeGreaterThan(4.9);
  expect(before.player.literalPlayableClearance).toBeGreaterThanOrEqual(0);
  const roomFloorBefore = await readSceneObjectWorldPosition(
    page,
    "literal:architecture/room-floor",
  );
  expect(roomFloorBefore).not.toBeNull();

  expect(
    await page.evaluate(
      () =>
        (
          window as typeof window & {
            __QUARKATAMARI_PERFORMANCE__?: {
              completeLayer: () => boolean;
            };
          }
        ).__QUARKATAMARI_PERFORMANCE__?.completeLayer() ?? false,
    ),
  ).toBe(true);
  await page.waitForTimeout(900);
  const during = (await readPerformanceDiagnostics(page))!.runtime;
  expect(during.transitionActive).toBe(true);
  expect(during.player.surfaceY).toBeGreaterThan(0.02);
  expect(during.player.surfaceY).toBeLessThan(5.1);
  expect(during.player.cameraDistance).toBeGreaterThan(8);
  expect(during.player.projectedDiameter).toBeLessThan(220);
  expect(
    await readSceneObjectWorldPosition(
      page,
      "literal:architecture/room-floor",
    ),
  ).toEqual(roomFloorBefore);

  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? { era: runtime.era, transition: runtime.transitionActive }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({ era: 16, transition: false });
  const after = (await readPerformanceDiagnostics(page))!.runtime;
  expect(after.world.literalStage).toBe("room");
  expect(after.player.surfaceY).toBeCloseTo(0.02, 3);
  expect(after.player.literalPlayableClearance).toBeGreaterThanOrEqual(0);
  expect(after.player.cameraLiteralPlayableClearance).toBeGreaterThanOrEqual(
    0.39,
  );
  expect(after.player.z).toBeLessThanOrEqual(
    after.world.literalPlayableBounds!.maxZ - 0.7,
  );
  expect(
    await readSceneObjectWorldPosition(
      page,
      "literal:architecture/room-floor",
    ),
  ).toEqual(roomFloorBefore);
});

test("the porch threshold cannot strand the player off the yard", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLearningEra(page, "vehicle-yard", 18);
  await begin(page);
  await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          setPlayerPosition: (x: number, z: number) => unknown;
          completeLayer: () => boolean;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    diagnostics?.setPlayerPosition(0, 40);
  });
  const before = (await readPerformanceDiagnostics(page))!.runtime;
  expect(before.world.literalStage).toBe("porch");
  expect(before.player.literalPlayableClearance).toBeGreaterThanOrEqual(0);

  expect(
    await page.evaluate(
      () =>
        (
          window as typeof window & {
            __QUARKATAMARI_PERFORMANCE__?: {
              completeLayer: () => boolean;
            };
          }
        ).__QUARKATAMARI_PERFORMANCE__?.completeLayer() ?? false,
    ),
  ).toBe(true);
  await expect
    .poll(
      async () => {
        const runtime = (await readPerformanceDiagnostics(page))?.runtime;
        return runtime
          ? { era: runtime.era, transition: runtime.transitionActive }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({ era: 19, transition: false });
  const after = (await readPerformanceDiagnostics(page))!.runtime;
  expect(after.world.literalStage).toBe("yard");
  expect(after.player.literalPlayableClearance).toBeGreaterThanOrEqual(0);
  expect(after.player.z).toBeLessThanOrEqual(
    after.world.literalPlayableBounds!.maxZ - 0.7,
  );
});

test("collected room props stay authored through battery LOD frames", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "battery");
  await captureThreeScenes(page);
  await seedLearningEra(page, "everyday-kingdom", 16);
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups
          .authoredAnchorIds.length ?? 0,
      { timeout: 30_000 },
    )
    .toBe(6);

  const collectedNames = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          collectCurrentPickup: () => string | null;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return Array.from({ length: 6 }, () =>
      diagnostics?.collectCurrentPickup() ?? null,
    );
  });
  expect(collectedNames).toEqual([
    "shoe",
    "chair",
    "couch",
    "floor lamp",
    "guitar",
    "potted plant",
  ]);

  const expectedAttachmentIds = [
    "everyday-kingdom/shoe",
    "everyday-kingdom/chair",
    "everyday-kingdom/couch",
    "everyday-kingdom/floor-lamp",
    "everyday-kingdom/guitar",
    "everyday-kingdom/potted-plant",
  ].sort();
  await expect
    .poll(
      async () => {
        const representations = (await readPerformanceDiagnostics(page))
          ?.runtime.representations;
        return representations
          ? {
              attachments: representations.attachments,
              visible: representations.visibleAttachments,
              proxies: representations.proxyPieces,
              allProxy: representations.attachmentProxyActive,
              ids: [...representations.attachmentIds].sort(),
              settled: representations.attachmentDistances.every(
                (distance) => distance > 0,
              ),
            }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({
      attachments: 4,
      visible: 4,
      proxies: 2,
      allProxy: false,
      ids: expectedAttachmentIds,
      settled: true,
    });

  const lens = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          setLens: (value: number) => number;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.setLens(32) ?? 0;
  });
  expect(lens).toBe(32);
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));

  for (let sample = 0; sample < 12; sample += 1) {
    await page.waitForTimeout(450);
    const snapshot = await readPerformanceDiagnostics(page);
    const representations = snapshot?.runtime.representations;
    expect(snapshot?.runtime.quality).toBe("battery");
    expect(representations?.attachmentProxyActive).toBe(false);
    expect(representations?.visibleAttachments).toBe(
      representations?.attachments,
    );
    expect(representations?.visibleAttachments).toBeGreaterThan(0);
    expect([...(representations?.attachmentIds ?? [])].sort()).toEqual(
      expectedAttachmentIds,
    );
  }

  const visibleAuthoredMash = await page.evaluate(() => {
    const scenes = (
      window as typeof window & {
        __QUARKATAMARI_SCENES__?: Array<{
          traverse: (visit: (object: Record<string, any>) => void) => void;
        }>;
      }
    ).__QUARKATAMARI_SCENES__ ?? [];
    const authored: Array<{
      name: string;
      meshChildren: number;
      worldScale: number;
    }> = [];
    for (const scene of scenes) {
      scene.traverse((object) => {
        if (!String(object.name).startsWith("mash:authored:")) return;
        let visible = object.visible !== false;
        for (let parent = object.parent; parent && visible; parent = parent.parent) {
          visible = parent.visible !== false;
        }
        if (!visible) return;
        let meshChildren = 0;
        object.traverse((child: Record<string, any>) => {
          if (child.isMesh) meshChildren += 1;
        });
        authored.push({
          name: String(object.name),
          meshChildren,
          worldScale: Math.max(
            Number(object.scale?.x ?? 0),
            Number(object.scale?.y ?? 0),
            Number(object.scale?.z ?? 0),
          ),
        });
      });
    }
    return authored.sort((a, b) => a.name.localeCompare(b.name));
  });
  expect(visibleAuthoredMash).toHaveLength(4);
  expect(visibleAuthoredMash.every(({ meshChildren }) => meshChildren > 0)).toBe(
    true,
  );
  expect(visibleAuthoredMash.every(({ worldScale }) => worldScale > 0.01)).toBe(
    true,
  );
});

test("a pickup burst merges the attached proxy once per rendered frame", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await enablePerformanceDiagnostics(page, "battery");
  await seedLearningEra(page, "everyday-kingdom", 16);
  await begin(page);

  await expect
    .poll(
      async () =>
        (await readPerformanceDiagnostics(page))?.runtime.pickups
          .authoredAnchorIds.length ?? 0,
      { timeout: 30_000 },
    )
    .toBe(6);
  const before = (await readPerformanceDiagnostics(page))!;
  expect(before.runtime.representations.proxyRefreshPending).toBe(false);

  // Six collections in one task: the battery rich budget is four, so the
  // fifth and sixth each push a piece into the proxy and ask for a rebuild.
  // Read back in that same task, before any frame, nothing has merged yet.
  const burst = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          collectCurrentPickup: () => string | null;
          snapshot: () => {
            runtime: {
              representations: {
                proxyRefreshRequests: number;
                proxyRebuilds: number;
                proxyRefreshPending: boolean;
              };
            };
          };
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__!;
    const collected = Array.from(
      { length: 6 },
      () => diagnostics.collectCurrentPickup() ?? null,
    );
    return { collected, ...diagnostics.snapshot().runtime.representations };
  });
  expect(burst.collected.filter(Boolean)).toHaveLength(6);
  expect(burst.proxyRebuilds).toBe(before.runtime.representations.proxyRebuilds);
  expect(
    burst.proxyRefreshRequests -
      before.runtime.representations.proxyRefreshRequests,
  ).toBeGreaterThanOrEqual(2);
  expect(burst.proxyRefreshPending).toBe(true);

  // Several rendered frames later the queue has drained exactly once.
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              pending: snapshot.runtime.representations.proxyRefreshPending,
              settled:
                snapshot.phases.frame.count - before.phases.frame.count >= 3,
            }
          : null;
      },
      { timeout: 15_000 },
    )
    .toEqual({ pending: false, settled: true });

  const after = (await readPerformanceDiagnostics(page))!;
  const representations = after.runtime.representations;
  expect(
    representations.proxyRebuilds - before.runtime.representations.proxyRebuilds,
  ).toBe(1);
  expect(representations.attachments + representations.proxyPieces).toBe(6);
  expect(representations.attachments).toBe(4);
  expect(representations.proxyPieces).toBe(2);
  expect(representations.attachmentProxyActive).toBe(false);
  expect(representations.richMashDrawCalls).toBeLessThanOrEqual(12);
  expect(after.runtime.drawCalls).toBeLessThanOrEqual(
    after.runtime.budget.maxDrawCalls,
  );
});

test("Giant Worlds uses an atmospheric orbit instead of a solid surface", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page, "balanced");
  await begin(page);
  const previewed = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        previewEra: (index: number) => number;
      };
    };
    return debugWindow.__QUARKATAMARI_PERFORMANCE__?.previewEra(26);
  });
  expect(previewed).toBe(26);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return snapshot?.runtime.era === 26
        ? snapshot.runtime.world
        : null;
    })
    .toMatchObject({
      kind: "giant-atmosphere",
      surface: "atmosphere",
      groundVisible: false,
      atmosphericCloudTop: true,
    });
});

test("a learning scale shift rebuilds once and repopulates through the work queue", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.clock.install();
  await enablePerformanceDiagnostics(page, "balanced");
  await seedAttachedFoam(page);
  await begin(page);
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return Boolean(
          snapshot &&
            snapshot.runtime.pickups.active ===
              snapshot.runtime.pickups.target &&
            snapshot.runtime.pickups.queued === 0,
        );
      },
      { timeout: 30_000 },
    )
    .toBe(true);
  const before = await readPerformanceDiagnostics(page);
  expect(before?.runtime.pickups.active).toBe(
    before?.runtime.pickups.target,
  );
  expect(before?.runtime.mode).toBe("learning");
  const initialAttachmentScale =
    before?.runtime.representations.attachmentScale ?? 0;
  expect(initialAttachmentScale).toBeGreaterThan(0);
  expect(before?.runtime.world).toMatchObject({
    kind: "void",
    surface: "none",
    semanticViewScale: 0,
    foundationLayers: [],
    foundationPresentation: "none",
    foundationNearest: null,
    foundationCompressed: [],
    foundationAncestryCount: 0,
    foundationKey: "none",
    groundVisible: false,
    foundationSurfaceMemory: false,
    dustVisible: false,
    environmentChildren: 0,
    atmosphericCloudTop: false,
    substrateChildren: 0,
    substrateAuthoredInstances: 0,
    substrateGenericInstances: 0,
    substrateRenderedAuthoredInstances: 0,
    substrateRenderedGenericInstances: 0,
  });
  const startPosition = before?.runtime.player ?? { x: 0, z: 0 };
  await page.keyboard.down("w");
  try {
    await expect
      .poll(
        async () => {
          const player = (await readPerformanceDiagnostics(page))?.runtime.player;
          return player
            ? Math.hypot(player.x - startPosition.x, player.z - startPosition.z)
            : 0;
        },
        { timeout: 15_000 },
      )
      .toBeGreaterThan(0.01);
  } finally {
    await page.keyboard.up("w");
  }
  await page.clock.pauseAt(
    (await page.evaluate(() => Date.now())) + 10_000,
  );
  const handoff = await page.evaluate(() => {
    const debugWindow = window as typeof window & {
      __QUARKATAMARI_PERFORMANCE__?: {
        completeLayer: () => boolean;
        snapshot: () => PerformanceSnapshot;
      };
    };
    const diagnostics = debugWindow.__QUARKATAMARI_PERFORMANCE__;
    const triggered = diagnostics?.completeLayer() ?? false;
    const start = diagnostics?.snapshot().runtime ?? null;
    const radius = start?.radius ?? 0;
    return { triggered, radius, start };
  });
  expect(handoff.triggered).toBe(true);
  const startHandoff = handoff.start;
  expect(startHandoff).not.toBeNull();
  expect(startHandoff?.transitionActive).toBe(true);
  expect(
    startHandoff?.backgroundDepth.transitionOutgoingPickups,
  ).toBeGreaterThan(0);
  expect(
    startHandoff?.backgroundDepth.transitionIncomingPickups,
  ).toBeGreaterThan(0);

  await page.clock.runFor(900);
  const middleHandoff =
    (await readPerformanceDiagnostics(page))?.runtime ?? null;
  expect(middleHandoff).not.toBeNull();
  expect(middleHandoff?.transitionActive).toBe(true);
  expect(
    middleHandoff?.backgroundDepth.transitionOutgoingPickups,
  ).toBeGreaterThan(0);
  expect(
    middleHandoff?.backgroundDepth.transitionIncomingPickups,
  ).toBeGreaterThan(0);
  expect(middleHandoff?.backgroundDepth.transitionRugVisible).toBe(true);
  expect(middleHandoff?.backgroundDepth.transitionRugMode).toBe("plane");
  expect(
    middleHandoff?.backgroundDepth.transitionRugOpacity,
  ).toBeGreaterThan(0);

  await page.clock.runFor(600);
  const lateHandoff =
    (await readPerformanceDiagnostics(page))?.runtime ?? null;
  expect(lateHandoff).not.toBeNull();
  expect(lateHandoff?.transitionActive).toBe(true);
  expect(
    lateHandoff?.backgroundDepth.transitionRugOpacity,
  ).toBeGreaterThan(0.12);
  expect(
    lateHandoff?.backgroundDepth.transitionHandoffFlatten,
  ).toBeLessThan(0.5);
  expect(
    lateHandoff?.backgroundDepth.transitionIncomingScale,
  ).toBeLessThan((lateHandoff?.worldScale ?? 0) * 0.6);
  expect(
    lateHandoff?.backgroundDepth.transitionOutgoingMeanDistance ?? Infinity,
  ).toBeLessThan(
    startHandoff?.backgroundDepth.transitionOutgoingMeanDistance ?? 0,
  );
  expect(
    lateHandoff?.backgroundDepth.transitionOutgoingMeanBaseY ?? Infinity,
  ).toBeLessThan(
    startHandoff?.backgroundDepth.transitionOutgoingMeanBaseY ?? 0,
  );
  expect(
    lateHandoff?.backgroundDepth.transitionOutgoingMeanRenderedScaleY ??
      Infinity,
  ).toBeLessThan(
    startHandoff?.backgroundDepth.transitionOutgoingMeanRenderedScaleY ?? 0,
  );
  expect(
    lateHandoff?.backgroundDepth.transitionIncomingMaxRenderedScaleY ??
      Infinity,
  ).toBeLessThan(
    startHandoff?.backgroundDepth.transitionIncomingMaxRenderedScaleY ?? 0,
  );
  await page.clock.runFor(400);
  await page.clock.resume();
  await expect
    .poll(
      async () => {
        const snapshot = await readPerformanceDiagnostics(page);
        return snapshot
          ? {
              era: snapshot.runtime.era,
              generation: snapshot.runtime.worldGeneration,
              transition: snapshot.runtime.transitionActive,
              settled:
                snapshot.runtime.pickups.current ===
                  snapshot.runtime.pickups.target &&
                snapshot.runtime.pickups.queued === 0 &&
                snapshot.runtime.pickups.retiring === 0,
            }
          : null;
      },
      { timeout: 30_000 },
    )
    .toEqual({
      era: (before?.runtime.era ?? 0) + 1,
      generation: expect.any(Number),
      transition: false,
      settled: true,
    });
  const after = await readPerformanceDiagnostics(page);
  expect(after?.runtime.worldGeneration).toBe(
    (before?.runtime.worldGeneration ?? 0) + 1,
  );
  expect(after?.runtime.pickups.current).toBe(after?.runtime.pickups.target);
  expect(after?.runtime.pickups.resident).toBe(0);
  expect(after?.runtime.pickups.deferredDisposals).toBe(0);
  expect(after?.runtime.pickups.active).toBe(
    after?.runtime.pickups.target,
  );
  expect(after?.runtime.pickups.maxSpawnedPerFrame).toBeLessThanOrEqual(
    after?.runtime.pickups.maxPerFrame ?? 0,
  );
  expect(after?.runtime.world.environmentChildren).toBeGreaterThan(0);
  expect(after?.runtime.world.substrateChildren).toBeGreaterThan(0);
  expect(after?.runtime.world.foundationLayers).toEqual([0]);
  expect(after?.runtime.world.foundationNearest).toBe("theory-playground");
  expect(after?.runtime.world.foundationCompressed).toEqual([]);
  expect(after?.runtime.backgroundDepth.foundationNearestGrounded).toBe(true);
  expect(after?.runtime.backgroundDepth.foundationNearestPlacement).toBe(
    "surface",
  );
  expect(after?.runtime.backgroundDepth.foundationRugVisible).toBe(true);
  expect(after?.runtime.world.dustVisible).toBe(true);
  expect(after?.runtime.playerScale).toBeCloseTo(1, 5);
  expect(after?.runtime.worldScale).toBeCloseTo(1, 5);
  expect(
    (after?.runtime.representations.attachmentScale ?? 0) /
      initialAttachmentScale,
  ).toBeCloseTo(
    (after?.runtime.radius ?? 0) / handoff.radius,
    5,
  );
});

test("a planetary handoff folds the previous layer into the ground shell", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.clock.install();
  await enablePerformanceDiagnostics(page, "balanced");
  await seedLearningEra(page, "moon-scale", 24);
  await begin(page);
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return snapshot
        ? {
            era: snapshot.runtime.era,
            queued: snapshot.runtime.pickups.queued,
            populated:
              snapshot.runtime.pickups.current ===
              snapshot.runtime.pickups.target,
          }
        : null;
    }, { timeout: 30_000 })
    .toEqual({ era: 24, queued: 0, populated: true });

  await page.clock.pauseAt(
    (await page.evaluate(() => Date.now())) + 10_000,
  );
  const triggered = await page.evaluate(() => {
    const diagnostics = (
      window as typeof window & {
        __QUARKATAMARI_PERFORMANCE__?: {
          completeLayer: () => boolean;
        };
      }
    ).__QUARKATAMARI_PERFORMANCE__;
    return diagnostics?.completeLayer() ?? false;
  });
  await page.clock.runFor(1_200);
  const middle = (await readPerformanceDiagnostics(page))?.runtime ?? null;
  await page.clock.runFor(450);
  const late = (await readPerformanceDiagnostics(page))?.runtime ?? null;

  expect(triggered).toBe(true);
  expect(middle?.transitionActive).toBe(true);
  expect(middle?.backgroundDepth.transitionRugMode).toBe("shell");
  expect(middle?.backgroundDepth.transitionRugVisible).toBe(true);
  expect(
    middle?.backgroundDepth.transitionRugOpacity ?? 0,
  ).toBeGreaterThan(0);
  expect(late?.transitionActive).toBe(true);
  expect(late?.backgroundDepth.transitionRugMode).toBe("shell");
  expect(
    late?.backgroundDepth.transitionRugOpacity ?? 0,
  ).toBeGreaterThan(
    middle?.backgroundDepth.transitionRugOpacity ?? Infinity,
  );
  expect(
    late?.backgroundDepth.transitionOutgoingMeanDistance ?? Infinity,
  ).toBeLessThan(
    middle?.backgroundDepth.transitionOutgoingMeanDistance ?? 0,
  );
  expect(
    late?.backgroundDepth.transitionOutgoingMeanRenderedScaleY ??
      Infinity,
  ).toBeLessThan(
    middle?.backgroundDepth.transitionOutgoingMeanRenderedScaleY ?? 0,
  );
  expect(
    late?.backgroundDepth.transitionOutgoingMeanRenderedY ?? 0,
  ).toBeGreaterThan(0.8);
  expect(
    late?.backgroundDepth
      .transitionOutgoingMeanAbsoluteSurfaceClearance ?? Infinity,
  ).toBeLessThan(0.25);
  expect(
    late?.backgroundDepth
      .transitionOutgoingMaxAbsoluteSurfaceClearance ?? Infinity,
  ).toBeLessThan(0.5);
  expect(
    late?.backgroundDepth.transitionOutgoingMinSurfaceClearance ??
      -Infinity,
  ).toBeGreaterThan(-0.3);
  expect(
    late?.backgroundDepth
      .transitionOutgoingMeanAbsoluteSurfaceClearance ?? Infinity,
  ).toBeLessThan(
    middle?.backgroundDepth
      .transitionOutgoingMeanAbsoluteSurfaceClearance ?? 0,
  );

  await page.clock.runFor(250);
  await page.clock.resume();
  await expect
    .poll(async () => {
      const snapshot = await readPerformanceDiagnostics(page);
      return snapshot
        ? {
            era: snapshot.runtime.era,
            presentation: snapshot.runtime.world.foundationPresentation,
            rug: snapshot.runtime.backgroundDepth.foundationRugVisible,
            overlay:
              snapshot.runtime.backgroundDepth.foundationOverlayVisible,
            transition: snapshot.runtime.transitionActive,
            transitionRugMode:
              snapshot.runtime.backgroundDepth.transitionRugMode,
            underfoot:
              snapshot.runtime.backgroundDepth
                .foundationNearestUnderfootInstances,
            settled:
              snapshot.runtime.pickups.current ===
                snapshot.runtime.pickups.target &&
              snapshot.runtime.pickups.queued === 0,
          }
        : null;
    }, { timeout: 30_000 })
    .toEqual({
      era: 25,
      presentation: "shell",
      rug: true,
      overlay: false,
      transition: false,
      transitionRugMode: "none",
      underfoot: expect.any(Number),
      settled: true,
    });
  const landed = await readPerformanceDiagnostics(page);
  expect(
    landed?.runtime.backgroundDepth.foundationNearestUnderfootInstances ?? 0,
  ).toBeGreaterThanOrEqual(8);
});

test("a cold install can boot the lazy Three.js world offline", async ({
  context,
  page,
}) => {
  const legacyCache = "quarkatamari-v17-obsolete";
  await page.goto(`${appPath}favicon.svg`);
  await page.evaluate(async (name) => {
    await caches.open(name);
  }, legacyCache);
  expect(await page.evaluate((name) => caches.has(name), legacyCache)).toBe(true);

  await page.goto(appPath);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await expect
    .poll(() => page.evaluate((name) => caches.has(name), legacyCache))
    .toBe(false);
  await page.reload();
  await expect
    .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    .toBe(true);

  await context.setOffline(true);
  try {
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("heading", { name: /You are not a ball/ }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Play Long Game" }).click();
    await expect(page.locator("canvas.three-canvas")).toBeVisible({
      timeout: 30_000,
    });
  } finally {
    await context.setOffline(false);
  }
});

test("a waiting worker for the page's current build activates silently", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page);
  await page.goto(appPath);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "__QUARKATAMARI_UPDATE_DEBUG__" in
          (window as typeof window & {
            __QUARKATAMARI_UPDATE_DEBUG__?: unknown;
          }),
      ),
    )
    .toBe(true);

  await page.evaluate(async () => {
    const updateWindow = window as typeof window & {
      __QUARKATAMARI_UPDATE_DEBUG__?: {
        buildVersion: string;
        considerWaitingWorker: (worker: ServiceWorker) => Promise<void>;
      };
      __QUARKATAMARI_UPDATE_MESSAGES__?: unknown[];
    };
    const debug = updateWindow.__QUARKATAMARI_UPDATE_DEBUG__;
    if (!debug) throw new Error("Update diagnostics did not initialize");
    const fakeWorker = {
      state: "installed",
      scriptURL: `${location.origin}/service-worker.js?build=${encodeURIComponent(debug.buildVersion)}`,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      postMessage: (message: { type?: string }, transfer?: Transferable[]) => {
        if (message.type === "GET_BUILD_VERSION") {
          (transfer?.[0] as MessagePort | undefined)?.postMessage({
            type: "BUILD_VERSION",
            version: debug.buildVersion,
          });
          return;
        }
        updateWindow.__QUARKATAMARI_UPDATE_MESSAGES__ ??= [];
        updateWindow.__QUARKATAMARI_UPDATE_MESSAGES__.push(message);
      },
    } as unknown as ServiceWorker;
    await debug.considerWaitingWorker(fakeWorker);
  });

  await expect(page.getByRole("status", { name: "Update ready" })).toHaveCount(0);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as typeof window & {
              __QUARKATAMARI_UPDATE_MESSAGES__?: unknown[];
            }
          ).__QUARKATAMARI_UPDATE_MESSAGES__,
      ),
    )
    .toEqual([{ type: "ACTIVATE_UPDATE" }]);
});

test("an initially unidentified current worker retries without a false action", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page);
  await page.goto(appPath);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "__QUARKATAMARI_UPDATE_DEBUG__" in
          (window as typeof window & {
            __QUARKATAMARI_UPDATE_DEBUG__?: unknown;
          }),
      ),
    )
    .toBe(true);

  await page.evaluate(async () => {
    const updateWindow = window as typeof window & {
      __QUARKATAMARI_UPDATE_DEBUG__?: {
        buildVersion: string;
        considerWaitingWorker: (worker: ServiceWorker) => Promise<void>;
      };
      __QUARKATAMARI_UPDATE_MESSAGES__?: unknown[];
    };
    const debug = updateWindow.__QUARKATAMARI_UPDATE_DEBUG__;
    if (!debug) throw new Error("Update diagnostics did not initialize");
    let versionRequests = 0;
    await debug.considerWaitingWorker({
      state: "installed",
      scriptURL: `${location.origin}/service-worker.js`,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      postMessage: (
        message: { type?: string },
        transfer?: Transferable[],
      ) => {
        if (message.type === "GET_BUILD_VERSION") {
          versionRequests += 1;
          if (versionRequests < 2) return;
          (transfer?.[0] as MessagePort | undefined)?.postMessage({
            type: "BUILD_VERSION",
            version: debug.buildVersion,
          });
          return;
        }
        updateWindow.__QUARKATAMARI_UPDATE_MESSAGES__ ??= [];
        updateWindow.__QUARKATAMARI_UPDATE_MESSAGES__.push(message);
      },
    } as unknown as ServiceWorker);
  });

  await expect(page.getByRole("status", { name: "Update ready" })).toHaveCount(0);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as typeof window & {
              __QUARKATAMARI_UPDATE_MESSAGES__?: unknown[];
            }
          ).__QUARKATAMARI_UPDATE_MESSAGES__,
      ),
    )
    .toEqual([{ type: "ACTIVATE_UPDATE" }]);
});

test("a stale waiting worker cannot be offered as a downgrade", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page);
  await page.goto(appPath);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "__QUARKATAMARI_UPDATE_DEBUG__" in
          (window as typeof window & {
            __QUARKATAMARI_UPDATE_DEBUG__?: unknown;
          }),
      ),
    )
    .toBe(true);
  await page.route("**/_app/version.json", async (route) => {
    await route.fulfill({ json: { version: "deployed-test-build" } });
  });

  await page.evaluate(async () => {
    const debug = (
      window as typeof window & {
        __QUARKATAMARI_UPDATE_DEBUG__?: {
          considerWaitingWorker: (worker: ServiceWorker) => Promise<void>;
        };
      }
    ).__QUARKATAMARI_UPDATE_DEBUG__;
    if (!debug) throw new Error("Update diagnostics did not initialize");
    await debug.considerWaitingWorker({
      state: "installed",
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      postMessage: (
        message: { type?: string },
        transfer?: Transferable[],
      ) => {
        if (message.type !== "GET_BUILD_VERSION") return;
        (transfer?.[0] as MessagePort | undefined)?.postMessage({
          type: "BUILD_VERSION",
          version: "stale-test-build",
        });
      },
    } as unknown as ServiceWorker);
  });

  await expect(page.getByRole("status", { name: "Update ready" })).toHaveCount(0);
});

test("a newly loaded build confirms the update only once", async ({ page }) => {
  await page.goto(appPath);
  // The first mount writes this key. Seed only after that write, or
  // a late mount can consume the simulated update before the reload.
  await page.waitForFunction(() => !!localStorage.getItem("quantamari-last-seen-build"));
  await page.evaluate(() => {
    localStorage.setItem("quantamari-last-seen-build", "older-test-build");
  });
  await page.reload();
  await expect(page.locator(".toast")).toContainText(
    `Quantamari updated to v${appVersion}.`,
  );

  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.quarkatamariReady === "true");
  await expect(page.locator(".toast")).toHaveCount(0);
});

test("a waiting update stays visible outside the menu until activated", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page);
  await page.goto(appPath);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "__QUARKATAMARI_UPDATE_DEBUG__" in
          (window as typeof window & {
            __QUARKATAMARI_UPDATE_DEBUG__?: unknown;
          }),
      ),
    )
    .toBe(true);

  await page.route("**/_app/version.json", async (route) => {
    await route.fulfill({ json: { version: "future-test-build" } });
  });

  await page.evaluate(async () => {
    const updateWindow = window as typeof window & {
      __QUARKATAMARI_UPDATE_DEBUG__?: {
        considerWaitingWorker: (worker: ServiceWorker) => Promise<void>;
      };
      __QUARKATAMARI_UPDATE_MESSAGES__?: unknown[];
    };
    const debug = updateWindow.__QUARKATAMARI_UPDATE_DEBUG__;
    if (!debug) throw new Error("Update diagnostics did not initialize");
    const fakeWorker = {
      state: "installed",
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      postMessage: (
        message: { type?: string },
        transfer?: Transferable[],
      ) => {
        if (message.type === "GET_BUILD_VERSION") {
          (transfer?.[0] as MessagePort | undefined)?.postMessage({
            type: "BUILD_VERSION",
            version: "future-test-build",
          });
          return;
        }
        updateWindow.__QUARKATAMARI_UPDATE_MESSAGES__ ??= [];
        updateWindow.__QUARKATAMARI_UPDATE_MESSAGES__.push(message);
      },
    } as unknown as ServiceWorker;
    await debug.considerWaitingWorker(fakeWorker);
  });

  const banner = page.getByRole("status", { name: "Update ready" });
  const updateButton = banner.getByRole("button", { name: "Update now" });
  await expect(banner).toBeVisible();
  await expect(updateButton).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Game menu" })).toBeHidden();
  await page.waitForTimeout(750);
  await expect(banner).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  const bounds = await banner.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(390);

  await updateButton.click();
  await expect(banner).toContainText("Updating Quantamari");
  await expect(banner.getByRole("button", { name: "Loading…" })).toBeDisabled();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (
            window as typeof window & {
              __QUARKATAMARI_UPDATE_MESSAGES__?: unknown[];
            }
          ).__QUARKATAMARI_UPDATE_MESSAGES__,
      ),
    )
    .toEqual([{ type: "ACTIVATE_UPDATE" }]);
});

test("a failed update activation returns to a usable retry action", async ({
  page,
}) => {
  await enablePerformanceDiagnostics(page);
  await page.goto(appPath);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "__QUARKATAMARI_UPDATE_DEBUG__" in
          (window as typeof window & {
            __QUARKATAMARI_UPDATE_DEBUG__?: unknown;
          }),
      ),
    )
    .toBe(true);

  await page.evaluate(() => {
    const updateWindow = window as typeof window & {
      __QUARKATAMARI_UPDATE_DEBUG__?: {
        showUpdateReady: (worker: ServiceWorker) => void;
      };
    };
    updateWindow.__QUARKATAMARI_UPDATE_DEBUG__?.showUpdateReady({
      state: "installed",
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      postMessage: () => {
        throw new Error("synthetic activation failure");
      },
    } as unknown as ServiceWorker);
  });

  const banner = page.getByRole("status", { name: "Update ready" });
  await banner.getByRole("button", { name: "Update now" }).click();
  await expect(banner).toContainText("Update ready");
  await expect(banner.getByRole("button", { name: "Update now" })).toBeEnabled();
  await expect(page.locator(".toast")).toContainText(
    "The update could not start. Try Update now again.",
  );
});

test("a requested update still reloads when activation finishes late", async ({
  page,
}) => {
  test.setTimeout(30_000);
  await enablePerformanceDiagnostics(page);
  await page.goto(appPath);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          "__QUARKATAMARI_UPDATE_DEBUG__" in
          (window as typeof window & {
            __QUARKATAMARI_UPDATE_DEBUG__?: unknown;
          }),
      ),
    )
    .toBe(true);

  await page.evaluate(() => {
    const updateWindow = window as typeof window & {
      __QUARKATAMARI_UPDATE_DEBUG__?: {
        showUpdateReady: (worker: ServiceWorker) => void;
      };
    };
    let state: ServiceWorkerState = "installed";
    const listeners = new Set<EventListener>();
    updateWindow.__QUARKATAMARI_UPDATE_DEBUG__?.showUpdateReady({
      get state() {
        return state;
      },
      addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === "function") listeners.add(listener);
      },
      removeEventListener: (
        _type: string,
        listener: EventListenerOrEventListenerObject,
      ) => {
        if (typeof listener === "function") listeners.delete(listener);
      },
      postMessage: (message: { type?: string }) => {
        if (message.type !== "ACTIVATE_UPDATE") return;
        window.setTimeout(() => {
          state = "activated";
          localStorage.setItem("quantamari-late-update-test", "activated");
          const event = new Event("statechange");
          for (const listener of listeners) listener(event);
        }, 8_500);
      },
    } as unknown as ServiceWorker);
  });

  const reloaded = page.waitForEvent("load", { timeout: 15_000 });
  await page
    .getByRole("status", { name: "Update ready" })
    .getByRole("button", { name: "Update now" })
    .click();
  await reloaded;
  await expect
    .poll(() =>
      page.evaluate(() =>
        localStorage.getItem("quantamari-late-update-test"),
      ),
    )
    .toBe("activated");
});
