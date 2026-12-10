import { test, expect } from "@playwright/test";

test("GET /products returns status 200", async ({ request }) => {
 const res = await request.get("/products");
 expect(res.status()).toBe(200);

});

test("GET /products returns JSON content-type", async ({ request }) => {
  const res = await request.get("/products");
  expect(res.headers()["content-type"]).toContain("application/json");
});
