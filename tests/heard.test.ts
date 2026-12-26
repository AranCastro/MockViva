import { describe, expect, it } from "vitest";
import { withEnglishTerms } from "@/lib/heard";

describe("English terms heard as Tamil letters", () => {
  it.each([
    ["கன்ஃபியூஷன் மேட்ரிக்ஸ்", "confusion matrix"],
    ["கன்ஃப்யூஷன் மாட்ரிக்ஸ்", "confusion matrix"],
    ["ரேண்டம் ஃபாரஸ்ட்", "random forest"],
    ["ராண்டம் ஃபாரெஸ்ட்", "random forest"],
    ["சென்டினல்", "sentinel"],
    ["சாட்டிலைட்", "satellite"],
    ["சேட்டலைட்", "satellite"],
    ["ரேடார்", "radar"],
    ["ஃப்ளட்", "flood"],
    ["ஃபிளட்", "flood"],
    ["எலிவேஷன்", "elevation"],
    ["த்ரெஷோல்ட்", "threshold"],
    ["கிளாசிஃபையர்", "classifier"],
    ["க்ளாசிஃபையர்", "classifier"],
    ["ட்ரெயினிங்", "training"],
    ["டெஸ்ட் பாயிண்ட்ஸ்", "test point"],
    ["கப்பா", "kappa"],
    ["95 பர்சென்ட்", "95 percent"],
    ["கிளவுட்", "cloud"],
    ["ரிலீஃப்", "relief"],
    ["வார்டு", "ward"],
    ["நைட்", "night"],
    ["டிஃபரென்ட் யூனிட்ஸ்", "different units"],
    ["இம்பார்ட்டன்ஸ்", "importance"],
    ["லேண்ட்சாட்", "landsat"],
    ["ப்ராஜெக்ட்", "project"],
    ["இன்டர்ன்ஷிப்", "internship"],
    ["பைத்தான்", "python"],
    ["ஸ்கிரிப்ட்", "script"],
    ["ஃபில்டர்", "filter"],
    ["ஓவர்லாப்", "overlap"],
    ["சூப்பர்வைசர்", "supervisor"],
  ])("reads %s as %s", (heard, english) => {
    expect(withEnglishTerms(heard).replace(/\s+/g, " ")).toContain(english);
  });

  it("leaves ordinary Tamil and English alone", () => {
    const plain = "நான் புள்ளிகளை தனியா வெச்சு சரிபார்த்தேன், மழை வந்தது, பாலம் கட்டினாங்க";
    expect(withEnglishTerms(plain)).toBe(`${plain} ${plain}`);
    expect(withEnglishTerms("I kept points aside")).toBe("I kept points aside");
  });
});
