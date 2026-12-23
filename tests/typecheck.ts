import type { CritiqueResult, DesignBrief, SocialFormat, ResearchRecord } from "../types/index";

const brief: DesignBrief = {
  purpose: "Exhibition poster",
  audience: "Gallery visitors",
  required_copy: ["WAVE / FORM"],
  format: { width: 18, height: 24, unit: "in" },
  output: "Editable HTML",
};
const critique: CritiqueResult = {
  medium: "poster", score: 3, verdict: "clear", findings: [],
  strongest_choice: "Artwork", first_fix: "Proofread",
};
const preset: SocialFormat = {
  width: 1080, height: 1350, aspect_ratio: "4:5", nominal_aspect_ratio: "4:5",
  status: "within_documented_photo_range",
};
const record: ResearchRecord = {
  source_id: null, object_id: null, title: null, creator: null, date: null,
  country_or_region: null, medium: null, object_url: null, rights_statement: null,
  image_url_if_permitted: null, principles_observed: [], access_date: null,
  verification_status: "unverified",
};
// @ts-expect-error unsupported medium
const invalidMedium: CritiqueResult["medium"] = "video";
// @ts-expect-error unsupported format units
const invalidUnit: DesignBrief["format"]["unit"] = "yards";
// @ts-expect-error required dimension missing
const invalidPreset: SocialFormat = { height: 100, aspect_ratio: "1:1", nominal_aspect_ratio: "1:1", status: "user_supplied_working_preset" };

void [brief, critique, preset, record, invalidMedium, invalidUnit, invalidPreset];
