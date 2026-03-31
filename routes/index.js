import express from "express"
import consign from "consign";

const PORT = 3000

const app = express();
app.set("json spaces", 4);

consign()
    .include("models")
    .then("middlewares.js")
    .then("routes")
    .then("libs/boot.js")
    .into(app);




app.get("/", (req, res) => {
    res.json({ status: "NTASK-API" })
})


app.get("/tasks", (req, res) => {
    res.json([
        { title: "fazer compras" },
        { title: "consertar o pc" }

    ])

})

module.exports = app => {
        app.db.sync().done(() => {
                    app.listen(app.get("port"), () => {
                                console.log(`Ntask API = porta ${app.get("port")}´);
                    });
            });
        }

        app.listen(PORT, () => {
            console.log(` Server is running on http: localhost: $ { PORT }
