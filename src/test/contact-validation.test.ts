import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/contact-validation";

const validEnquiry = {
  name: "Asha Verma",
  phone: "+91 9876543210",
  email: "",
  subject: "Community information",
  message: "Please share the verified public schedule.",
  website: "",
};

describe("public contact enquiry fields", () => {
  it("requires a full name", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, name: "" }).success).toBe(false);
  });

  it("requires a phone number", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, phone: "" }).success).toBe(false);
  });

  it("allows email to be left blank", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, email: "" }).success).toBe(true);
  });

  it("requires a subject", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, subject: "" }).success).toBe(false);
  });

  it("requires a message", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, message: "" }).success).toBe(false);
  });

  it("rejects a filled honeypot field", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, website: "spam.example" }).success).toBe(false);
  });
});