const request = require("supertest");
const app = require("../src/server");

describe("Application Tests", () => {

    test("Home page should return success", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe(
            "Hello! GitHub Actions CI/CD Project"
        );
    });

    test("Health endpoint should return healthy", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
    });

});
