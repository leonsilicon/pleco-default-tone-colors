import { expect, test } from "vite-plus/test";
import { plecoDefaultToneColorsDark, plecoDefaultToneColorsLight } from "../index.js";
import { plecoDefaultToneColorsListDark, plecoDefaultToneColorsListLight } from "../array.js";
import darkArrayJson from "../dark-array.json" with { type: "json" };
import darkObjectJson from "../dark-object.json" with { type: "json" };
import lightArrayJson from "../light-array.json" with { type: "json" };
import lightObjectJson from "../light-object.json" with { type: "json" };

test("exports the light tone colors", () => {
  expect(plecoDefaultToneColorsListLight).toEqual([
    "#9e9e9e",
    "#e53935",
    "#43a047",
    "#1e88e5",
    "#8e24aa",
    "#9e9e9e",
  ]);
  expect(plecoDefaultToneColorsLight).toEqual({
    tone0: "#9e9e9e",
    tone1: "#e53935",
    tone2: "#43a047",
    tone3: "#1e88e5",
    tone4: "#8e24aa",
    tone5: "#9e9e9e",
  });
  expect(lightArrayJson).toEqual(plecoDefaultToneColorsListLight);
  expect(lightObjectJson).toEqual(plecoDefaultToneColorsLight);
});

test("exports the dark tone colors", () => {
  expect(plecoDefaultToneColorsListDark).toEqual([
    "#bdbdbd",
    "#ef9a9a",
    "#a5d6a7",
    "#90caf9",
    "#ce93d8",
    "#bdbdbd",
  ]);
  expect(plecoDefaultToneColorsDark).toEqual({
    tone0: "#bdbdbd",
    tone1: "#ef9a9a",
    tone2: "#a5d6a7",
    tone3: "#90caf9",
    tone4: "#ce93d8",
    tone5: "#bdbdbd",
  });
  expect(darkArrayJson).toEqual(plecoDefaultToneColorsListDark);
  expect(darkObjectJson).toEqual(plecoDefaultToneColorsDark);
});
