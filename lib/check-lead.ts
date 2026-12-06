import { leadSchema } from "./validations/lead";
import { normalizeDutchPhone } from "./phone";
import { normalizeDutchPostcode } from "./postcode";

const good = leadSchema.safeParse({
  name: "Ada Owner",
  email: "Ada@Example.com",
  phone: "06 12345678",
  postcode: "1012ab",
  city: "Amsterdam",
  units: 2,
  monthly_rent: "",
  message: "",
  consent: true,
  locale: "nl",
  idempotency_key: "550e8400-e29b-41d4-a716-446655440000",
  honeypot: "",
});

const bad = leadSchema.safeParse({
  name: "A",
  email: "not-an-email",
  phone: "123",
  postcode: "AB",
  city: "",
  units: 0,
  monthly_rent: -1,
  message: "x".repeat(1001),
  consent: false,
  locale: "de",
  idempotency_key: "nope",
  honeypot: "",
});

if (!good.success) throw new Error("expected valid lead to pass");
if (good.data.email !== "ada@example.com") throw new Error("email should be lowercased");
if (good.data.phone !== "+31612345678") throw new Error("phone normalize failed");
if (good.data.postcode !== "1012 AB") throw new Error("postcode normalize failed");
if (bad.success) throw new Error("expected invalid lead to fail");
if (normalizeDutchPhone("0031612345678") !== "+31612345678") throw new Error("0031 normalize");
if (normalizeDutchPostcode("1234 AB") !== "1234 AB") throw new Error("postcode space");
console.log("lead schema check ok");
