import operatingHours from "./data/operatingHours.js";
import menuItem from "./data/menuItem.js";
import ejs from 'ejs';
import fastifyView from "@fastify/view";
import fastify from "fastify";
const app = fastify();
const port = 3000;

app.register(fastifyView, {
    engine: {
        ejs: ejs
    }
});

app.get("/", (request, reply) => {
    reply.view("views/index.ejs", {name: "What's Fare is Fair"});
});

app.get("/menu", (request, reply) => {
    reply.view("views/menu.ejs", {menuItem});
});

app.get("/hours", (request, reply) => {
    const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
    reply.view("views/hours.ejs", {operatingHours, days});//data available for hours.ejs
});

await app.listen({port}, (err, address) => {
    if(err) throw err;
    console.log(`Server running at ${address}`);
});

console.log(`Web server is listening at http://localhost:${port}`);