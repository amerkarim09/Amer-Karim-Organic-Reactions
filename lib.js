// Amer Karim Organic Reactions - what an organic substance gives with a reagent, and under what conditions (no DOM)
(function (root) {
  'use strict';

  // Each entry: what you start with, what you add, the type of reaction, the product and the conditions.
  var REACTIONS = [
    { from: 'ethene', with: 'hydrogen', type: 'addition', typeAr: 'إضافة', product: 'ethane',
      conditions: 'Ni catalyst, about 150 °C', equation: 'C2H4 + H2 → C2H6' },
    { from: 'ethene', with: 'bromine', type: 'addition', typeAr: 'إضافة', product: '1,2-dibromoethane',
      conditions: 'room temperature, in the dark, bromine water goes colourless', equation: 'C2H4 + Br2 → C2H4Br2' },
    { from: 'ethene', with: 'hydrogen bromide', type: 'addition', typeAr: 'إضافة', product: 'bromoethane',
      conditions: 'room temperature', equation: 'C2H4 + HBr → C2H5Br' },
    { from: 'ethene', with: 'water', type: 'hydration', typeAr: 'إماهة', product: 'ethanol',
      conditions: 'phosphoric acid catalyst, 300 °C, high pressure', equation: 'C2H4 + H2O → C2H5OH' },
    { from: 'ethene', with: 'itself', type: 'addition polymerisation', typeAr: 'بلمرة بالإضافة', product: 'poly(ethene)',
      conditions: 'high pressure, a catalyst, about 200 °C', equation: 'n C2H4 → (C2H4)n' },
    { from: 'ethane', with: 'chlorine', type: 'substitution', typeAr: 'استبدال', product: 'chloroethane',
      conditions: 'ultraviolet light', equation: 'C2H6 + Cl2 → C2H5Cl + HCl' },
    { from: 'methane', with: 'chlorine', type: 'substitution', typeAr: 'استبدال', product: 'chloromethane',
      conditions: 'ultraviolet light', equation: 'CH4 + Cl2 → CH3Cl + HCl' },
    { from: 'ethanol', with: 'oxygen', type: 'oxidation', typeAr: 'أكسدة', product: 'ethanoic acid',
      conditions: 'acidified potassium dichromate, warm, or air with bacteria', equation: 'C2H5OH + 2[O] → CH3COOH + H2O' },
    { from: 'ethanol', with: 'ethanoic acid', type: 'esterification', typeAr: 'أسترة', product: 'ethyl ethanoate',
      conditions: 'concentrated sulfuric acid, warm', equation: 'C2H5OH + CH3COOH ⇌ CH3COOC2H5 + H2O' },
    { from: 'ethanol', with: 'concentrated sulfuric acid', type: 'dehydration', typeAr: 'نزع ماء', product: 'ethene',
      conditions: 'about 170 °C', equation: 'C2H5OH → C2H4 + H2O' },
    { from: 'glucose', with: 'yeast', type: 'fermentation', typeAr: 'تخمر', product: 'ethanol and carbon dioxide',
      conditions: 'about 37 °C, no air', equation: 'C6H12O6 → 2 C2H5OH + 2 CO2' },
    { from: 'methane', with: 'oxygen', type: 'combustion', typeAr: 'احتراق', product: 'carbon dioxide and water',
      conditions: 'a flame, plenty of air', equation: 'CH4 + 2 O2 → CO2 + 2 H2O' },
    { from: 'ethene', with: 'acidified potassium manganate seven', type: 'oxidation', typeAr: 'أكسدة', product: 'ethane-1,2-diol',
      conditions: 'cold, dilute, the purple colour goes', equation: 'C2H4 + [O] + H2O → C2H4(OH)2' }
  ];

  function norm(v) {
    return String(v === undefined || v === null ? '' : v).trim().toLowerCase();
  }

  // Every substance that can be a starting point.
  function substances() {
    var out = [];
    for (var i = 0; i < REACTIONS.length; i++) if (out.indexOf(REACTIONS[i].from) < 0) out.push(REACTIONS[i].from);
    return out;
  }

  // Every reagent that can be added to at least one of them.
  function reagents() {
    var out = [];
    for (var i = 0; i < REACTIONS.length; i++) if (out.indexOf(REACTIONS[i].with) < 0) out.push(REACTIONS[i].with);
    return out;
  }

  // What happens when this reagent meets that substance, or a plain "nothing in the table" if it does not.
  function react(from, withWhat) {
    var f = norm(from), w = norm(withWhat);
    if (!f || !w) throw new Error('اختار المادة والكاشف');
    for (var i = 0; i < REACTIONS.length; i++) {
      if (norm(REACTIONS[i].from) === f && norm(REACTIONS[i].with) === w) return REACTIONS[i];
    }
    throw new Error('مفيش تفاعل بين ' + from + ' و' + withWhat + ' في الجدول المحفوظ');
  }

  // Everything a substance does, for the page to list.
  function allFor(from) {
    var f = norm(from);
    var out = [];
    for (var i = 0; i < REACTIONS.length; i++) if (norm(REACTIONS[i].from) === f) out.push(REACTIONS[i]);
    if (out.length === 0) throw new Error('مفيش تفاعلات محفوظة لـ ' + from);
    return out;
  }

  // Every reaction of a given type, which is how a question about "addition reactions" is answered.
  function byType(type) {
    var t = norm(type);
    var out = [];
    for (var i = 0; i < REACTIONS.length; i++) if (norm(REACTIONS[i].type) === t) out.push(REACTIONS[i]);
    if (out.length === 0) throw new Error('مفيش تفاعلات من النوع ' + type + ' في الجدول');
    return out;
  }

  var api = {
    REACTIONS: REACTIONS,
    substances: substances,
    reagents: reagents,
    react: react,
    allFor: allFor,
    byType: byType
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.OrganicReactions = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);