import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const O = require("../lib.js");

test("the substances and reagents on the shelf", () => {
  const s = O.substances();
  assert.ok(s.indexOf("ethene") >= 0);
  assert.ok(s.indexOf("ethanol") >= 0);
  assert.ok(s.indexOf("glucose") >= 0);
  const r = O.reagents();
  assert.ok(r.indexOf("bromine") >= 0);
  assert.ok(r.indexOf("yeast") >= 0);
  assert.equal(new Set(s).size, s.length, "no substance is listed twice");
});

test("the reactions of ethene", () => {
  const hbr = O.react("ethene", "hydrogen bromide");
  assert.equal(hbr.type, "addition");
  assert.equal(hbr.product, "bromoethane");
  assert.equal(hbr.equation, "C2H4 + HBr → C2H5Br");
  assert.match(O.react("ethene", "water").conditions, /phosphoric/);
  assert.equal(O.react("ethene", "itself").type, "addition polymerisation");
  assert.equal(O.react("Ethene", "Bromine").product, "1,2-dibromoethane", "the names are read in any case");
});

test("substitution, oxidation, esterification and the rest", () => {
  assert.equal(O.react("ethane", "chlorine").type, "substitution");
  assert.match(O.react("ethane", "chlorine").conditions, /ultraviolet/);
  assert.equal(O.react("ethanol", "oxygen").product, "ethanoic acid");
  assert.equal(O.react("ethanol", "ethanoic acid").type, "esterification");
  assert.equal(O.react("ethanol", "concentrated sulfuric acid").product, "ethene");
  assert.equal(O.react("glucose", "yeast").type, "fermentation");
  assert.equal(O.react("methane", "oxygen").type, "combustion");
});

test("a pair that is not in the table is refused", () => {
  assert.throws(() => O.react("ethane", "bromine"), /مفيش تفاعل/);
  assert.throws(() => O.react("", "bromine"), /اختار المادة/);
});

test("everything a substance does, and everything of one type", () => {
  const all = O.allFor("ethene");
  assert.ok(all.length >= 5, "ethene has several reactions");
  const types = all.map(function (r) { return r.type; });
  assert.ok(types.indexOf("addition") >= 0);
  const additions = O.byType("addition");
  assert.ok(additions.length >= 2);
  assert.ok(additions.every(function (r) { return r.type === "addition"; }));
  assert.throws(() => O.allFor("gold"), /مفيش تفاعلات/);
  assert.throws(() => O.byType("teleportation"), /مفيش تفاعلات من النوع/);
});

test("every reaction is complete", () => {
  for (const r of O.REACTIONS) {
    assert.ok(r.from && r.with && r.type && r.product && r.conditions && r.equation, `${r.from} with ${r.with} is complete`);
    assert.ok(r.equation.indexOf("→") >= 0 || r.equation.indexOf("⇌") >= 0, `${r.from} with ${r.with} has an arrow`);
    assert.ok(r.typeAr, `${r.from} with ${r.with} has its Arabic type`);
  }
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.OrganicReactions, "object");
  assert.equal(context.OrganicReactions.react("ethene", "hydrogen bromide").product, "bromoethane");
});