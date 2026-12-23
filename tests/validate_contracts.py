"""Optional development validation. Run with Python and jsonschema (Draft 2020-12)."""
import json
from pathlib import Path
from copy import deepcopy
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]

def load(path):
    return json.loads((ROOT / path).read_text())

def validator(name):
    schema = load(f"schemas/{name}.schema.json")
    Draft202012Validator.check_schema(schema)
    return Draft202012Validator(schema, format_checker=FormatChecker())

def positive(name, data):
    validator(name).validate(data)

def negative(name, data):
    assert not validator(name).is_valid(data), f"Invalid {name} was accepted"

for name in ("reference-collections", "format-registry", "anti-slop-rubric"):
    positive(name, load(f"{name}.json"))

references = load("reference-collections.json")
references["sources"][0]["agent_access"] = "invented"
negative("reference-collections", references)

formats = load("format-registry.json")
formats["social_media"]["instagram"]["feed_square"]["width"] = 0
negative("format-registry", formats)
formats = load("format-registry.json")
del formats["print_posters"]["us_standard"][0]["pixels_300ppi"]
negative("format-registry", formats)

rubric = load("anti-slop-rubric.json")
rubric["tells"]["shared"][0]["weight"] = "critical"
negative("anti-slop-rubric", rubric)

critique = {"medium": "poster", "score": 3, "verdict": "clear",
            "findings": [{"tell_id": "almost_text", "location": "footer", "evidence": "Misspelling", "fix": "Correct copy"}],
            "strongest_choice": "Artwork focal point", "first_fix": "Proofread"}
positive("critique-result", critique)
bad = deepcopy(critique)
bad["findings"][0]["location"] = ""
negative("critique-result", bad)
bad = deepcopy(critique)
bad["score"] = -1
negative("critique-result", bad)
bad = deepcopy(critique)
bad["verdict"] = "unverified"
negative("critique-result", bad)

record = {field: None for field in load("reference-collections.json")["research_fields"]}
record["principles_observed"] = []
record["verification_status"] = "unverified"
positive("research-record", record)
bad = deepcopy(record)
bad["object_url"] = "not a URL"
negative("research-record", bad)

brief = {"purpose": "Exhibition poster", "audience": "Gallery visitors",
         "required_copy": ["WAVE / FORM"], "format": {"width": 18, "height": 24, "unit": "in"}, "output": "Editable HTML"}
positive("design-brief", brief)
bad = deepcopy(brief)
bad["format"]["unit"] = "yards"
negative("design-brief", bad)

print("PASS: 6 schemas, 6 positive fixtures (3 live registries), 9 negative fixtures.")
