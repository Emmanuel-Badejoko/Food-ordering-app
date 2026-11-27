const path = require("path");
const fs = require("fs");
const swaggerJsdoc = require("swagger-jsdoc");


const routesPath = path.resolve(__dirname, "../routes");


console.log("Routes folder:", routesPath);
console.log("Folder exists:", fs.existsSync(routesPath));


if (fs.existsSync(routesPath)) {
    console.log("Route files:", fs.readdirSync(routesPath));
}


const options = {
    failOnErrors: true,

    definition: {
        openapi: "3.0.0",
        info: {
            title: "Food Ordering App API",
            version: "1.0.0",
            description: "API documentation for the Food Ordering Application",
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 5000}`,
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    // apis: [path.resolve(routesPath, "*.js")],
    apis: ["./src/routes/*.js"]
};


const swaggerSpec = swaggerJsdoc(options);


console.log("Swagger Paths:", Object.keys(swaggerSpec.paths || {}));


module.exports = swaggerSpec;
