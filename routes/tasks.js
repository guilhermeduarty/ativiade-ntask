module.exports = app => {
    return {
        findall: (params, callback) => {
            return callback([

                { title: "fazer compras" },
                { title: "consertar o pc" },
            ]);
        }
    }
}

module.exports = app => {
    const tasks = app.models.tasks;
    app.get("/tasks", (req, res) => {
        tasks.findall({}, (tasks) => {
            res.json({
                tasks: tasks
            });
        })
    })

}