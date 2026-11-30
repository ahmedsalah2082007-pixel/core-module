
const http = require("http");
const fs = require("fs");
const port = 3000;

const server = http.createServer((req, res) => {

    // 1.
    if (req.method === "POST" && req.url === "/user") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const newUser = JSON.parse(body);

            fs.readFile(__dirname + "/user.json", "utf8", (err, data) => {
                if (err) return res.end("File error");

                let users = JSON.parse(data);

                const exists = users.find(user => user.email === newUser.email);

                if (exists) {
                    return res.end(JSON.stringify({
                        message: "Email already exists."
                    }));
                }

                newUser.id = users.length > 0
                    ? users[users.length - 1].id + 1
                    : 1;

                users.push(newUser);

                fs.writeFile(__dirname + "/user.json", JSON.stringify(users), () => {
                    res.end(JSON.stringify({
                        message: "User added successfully."
                    }));
                });
            });
        });
    }

    // 2.
    else if (req.method === "PATCH" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const updatedData = JSON.parse(body);

            fs.readFile(__dirname + "/user.json", "utf8", (err, data) => {
                if (err) return res.end("File error");

                let users = JSON.parse(data);
                const user = users.find(u => u.id === id);

                if (!user) {
                    return res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                }

                Object.assign(user, updatedData);

                fs.writeFile(__dirname + "/user.json", JSON.stringify(users, null, 2), () => {
                    res.end(JSON.stringify({
                        message: "User updated successfully."
                    }));
                });
            });
        });
    }

    // 3.
    else if (req.method === "DELETE" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);

        fs.readFile(__dirname + "/user.json", "utf8", (err, data) => {
            if (err) return res.end("File error");

            let users = JSON.parse(data);
            const index = users.findIndex(user => user.id === id);

            if (index === -1) {
                return res.end(JSON.stringify({
                    message: "User ID not found."
                }));
            }

            users.splice(index, 1);

            fs.writeFile(__dirname + "/user.json", JSON.stringify(users, null, 2), () => {
                res.end(JSON.stringify({
                    message: "User deleted successfully."
                }));
            });
        });
    }

    // 4.
    else if (req.method === "GET" && req.url === "/user") {
        fs.readFile(__dirname + "/user.json", "utf8", (err, data) => {
            if (err) return res.end("File error");

            const users = JSON.parse(data);
            res.end(JSON.stringify(users));
        });
    }

    // 5.
    else if (req.method === "GET" && req.url.startsWith("/user/")) {
        const id = Number(req.url.split("/")[2]);

        fs.readFile(__dirname + "/user.json", "utf8", (err, data) => {
            if (err) return res.end("File error");

            const users = JSON.parse(data);
            const user = users.find(u => u.id === id);

            if (!user) {
                return res.end(JSON.stringify({
                    message: "User ID not found."
                }));
            }

            res.end(JSON.stringify(user));
        });
    }

});

server.listen(port, () => {
    console.log(`server is running on port ${port}`);
});
