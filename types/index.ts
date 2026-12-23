// Optional compile-time declarations for Anti-Slop Era's JSON contracts.
// Schemas validate runtime structure; these types do not enforce numeric bounds or URL formats.

export type ReferenceCollection = {
  id: string;
  name: string;
  human_url: string;
  agent_access: "web" | "graphql" | "dataset" | "json-http" | "api";
  agent_documentation_url: string | null;
  focus: string;
  suggested_queries: Array<string>;
  rights: string;
  access_notes: string;
};

export type ReferenceRegistry = {
  name: string;
  version: string;
  status: string;
  sources: Array<ReferenceCollection>;
  research_fields: Array<string>;
};

export type PhysicalDimensions = {
  width: number;
  height: number;
};

export type PixelDimensions = {
  width: number;
  height: number;
};

export type PrintFormat = {
  name: string;
  inches: PhysicalDimensions;
  mm: PhysicalDimensions;
  pixels_300ppi: PixelDimensions;
  aspect_ratio: string;
  nominal_aspect_ratio?: string;
  canonical_unit: "inches" | "mm";
};

export type SocialFormatStatus = "user_supplied_working_preset" | "within_documented_photo_range" | "documented_minimum_recommendation" | "documented_recommendation" | "legacy_supplied_preset" | "working_preset_ad_ratio_supported" | "alternative_working_preset" | "documented_ad_recommendation";

export type SafeZone = {
  reference_canvas: PixelDimensions;
  documented: PixelDimensions;
  recommended_canvas_estimate: PixelDimensions;
  note: string;
};

export type SocialFormat = {
  width: number;
  height: number;
  aspect_ratio: string;
  nominal_aspect_ratio: string;
  status: SocialFormatStatus;
  source_url?: string;
  checked_on?: string;
  notes?: string;
  safe_zone?: SafeZone;
};

export type VerticalSafeZoneHeuristic = {
  canvas: PixelDimensions;
  top_px: number;
  bottom_px: number;
  status: "user_supplied_working_heuristic";
  notes: string;
};

export type PrintPosterRegistry = {
  notes: string;
  default_bleed_example: {
    inches_per_edge: number;
    mm_per_edge: number;
    notes: string;
  };
  us_standard: Array<PrintFormat>;
  iso_international: Array<PrintFormat>;
};

export type SocialMediaRegistry = {
  notes: string;
  vertical_safe_zone_heuristic: VerticalSafeZoneHeuristic;
  instagram: Record<string, SocialFormat>;
  facebook: Record<string, SocialFormat>;
  x_twitter: Record<string, SocialFormat>;
  linkedin: Record<string, SocialFormat>;
  tiktok: Record<string, SocialFormat>;
  youtube: Record<string, SocialFormat>;
  pinterest: Record<string, SocialFormat>;
  threads: Record<string, SocialFormat>;
  snapchat: Record<string, SocialFormat>;
};

export type FormatRegistry = {
  name: string;
  version: string;
  updated_on: string;
  units: {
    digital: "pixels";
    print_resolution: "ppi";
  };
  print_posters: PrintPosterRegistry;
  social_media: SocialMediaRegistry;
  sources: Record<string, string>;
};

export type Medium = "art" | "poster" | "design";

export type Verdict = "clear" | "needs_editing" | "slop";

export type Severity = "strong" | "moderate" | "weak";

export type DesignTell = {
  id: string;
  name: string;
  weight: Severity;
  look_for: string;
  why_it_fails: string;
  exception: string;
  fix: string;
};

export type VerdictBand = {
  min: number;
  max: number | null;
  label: Verdict;
};

export type CritiqueRubric = {
  id: string;
  name: string;
  version: string;
  definition: string;
  core_test: string;
  not_slop: Array<string>;
  scoring: {
    weights: {
      strong: number;
      moderate: number;
      weak: number;
    };
    method: string;
    verdicts: Array<VerdictBand>;
    rules: Array<string>;
  };
  tells: {
    shared: Array<DesignTell>;
    art: Array<DesignTell>;
    poster: Array<DesignTell>;
    design: Array<DesignTell>;
  };
  output_format: {
    medium: string;
    score: string;
    verdict: string;
    findings: Array<{
      tell_id: string;
      location: string;
      evidence: string;
      fix: string;
    }>;
    strongest_choice: string;
    first_fix: string;
  };
};

export type CritiqueFinding = {
  tell_id: string;
  location: string;
  evidence: string;
  fix: string;
};

export type CritiqueResult = {
  medium: Medium;
  score: number;
  verdict: Verdict;
  findings: Array<CritiqueFinding>;
  strongest_choice: string;
  first_fix: string;
  inspection_limits?: Array<string>;
};

export type ResearchRecord = {
  source_id: string | null;
  object_id: string | null;
  title: string | null;
  creator: string | null;
  date: string | null;
  country_or_region: string | null;
  medium: string | null;
  object_url: string | null;
  rights_statement: string | null;
  image_url_if_permitted: string | null;
  principles_observed: Array<string>;
  access_date: string | null;
  verification_status: string;
};

export type DesignBrief = {
  purpose: string;
  audience: string;
  required_copy: Array<string>;
  artwork?: Array<{
    description: string;
    source_uri?: string;
    rights?: string;
  }>;
  format: {
    width: number;
    height: number;
    unit: "px" | "in" | "mm";
    ppi?: number;
  };
  output: string;
  constraints?: Array<string>;
};
