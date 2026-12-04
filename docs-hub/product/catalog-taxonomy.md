---
title: Catalog taxonomy
owner: DAFA Engineering
status: draft
last_verified: 2026-12-03
tags: [product, catalog]
related: [age-stage-guidelines.md, gift-box-strategy.md, ../architecture/data-model.md]
---

# Catalog taxonomy

Agreed collections and **candidate** products. This is a starting catalog, not confirmed inventory or a supplier list. Candidate brands are not confirmed suppliers and are not proof of local availability.

A product may be sold individually, included in selected boxes, or offered as an add-on.

## Collections

### The First Days: Newborn Welcome (mainly 0 to 3 months)
Muslin swaddle · hooded bath towel · burp cloths · newborn cotton romper · baby feeding bottle · baby pacifier · baby grooming set · baby skincare set · keepsake box · personalized name card.
Candidate brands: aden + anais, Liewood, Petit Bateau, Philips Avent, BIBS, Frida Baby, Mustela, premium Egyptian alternatives.

### The Daily Ritual: Everyday Care (0 to 24 months, product-specific)
Portable changing mat · diaper caddy · wet/dry bag · baby cleansing gel · baby lotion · baby wipes · cotton washcloths · baby hair brush and comb · baby nail care set · diaper rash cream · changing pouch · hooded towel.

### The Mom Edit: Mother Essentials
Premium cotton robe · insulated tumbler · motherhood journal · mom toiletry pouch · satin sleep mask · hand cream · nursing pads (optional) · nipple care balm (optional) · breast milk storage bags (optional) · nursing cover (optional) · breast pump (special add-on or separate product, never automatically included).
Never assume every mother breastfeeds; breastfeeding items are always optional and clearly described.

### The Little Foodie: Feeding & Weaning (6 to 24 months, readiness-dependent)
Silicone suction plate · silicone bowl · baby feeding spoons · training cup · straw cup · silicone bib · sleeved bib · food storage containers · snack container · toddler cutlery set · silicone placemat · food-grade freezer tray.
Candidate brands: Mushie, b.box, Munchkin, Done by Deer.

### The Little Memories: Memories, Play & Development (0 to 24 months)
Baby memory book · milestone cards · wooden keepsake box · baby photo frame · personalized name plaque · high-contrast cards · soft fabric book · baby teether · sensory toy · stacking cups · shape sorter · large building blocks · interactive board book · toddler puzzle · chunky crayons.
Candidate brands: Pearhead, Manhattan Toy, Done by Deer, Fisher-Price, Infantino, LEGO DUPLO, Usborne, Melissa & Doug.

### Complementary products
Bottle cleaning brush · bottle drying rack · pacifier case · extra burp cloths · baby diaper bag · complete feeding set.

## Product data fields

Supported fields (not every field is mandatory for every product):

| Group | Fields |
|---|---|
| Identity | product ID, SKU, slug, Arabic name, English name |
| Description | short description, full description (ar/en per D13) |
| Classification | collection(s), category, brand, manufacturer, occasion tags |
| Media | images with alt text (alt text describes the image; never invented specs) |
| Physical | material, composition, color, variant, dimensions, weight |
| Suitability | minimum and maximum recommended age (months), age stages |
| Safety | safety warnings, usage instructions, care instructions (structured, from the manufacturer) |
| Origin | country of origin (only when verified), supplier and sourcing details, authenticity/documentation status |
| Commerce | cost, selling price (minor units), currency, stock, availability |
| Publishing | publication status (draft / published / archived), can be included in boxes |

Rules:
- Distinguish **unknown** (NULL, "not verified") from **empty** values.
- Never invent specifications, certifications, suppliers, prices, stock or availability.
- A product cannot be published without the safety-critical fields that apply to it (age guidance, warnings); exact rules are set in the Catalog module spec.
- AI-drafted descriptions are stored as drafts with source references until approved.
