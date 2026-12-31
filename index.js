import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

let nextWebsiteID = 3;
let websites = [
  {
    id: 1,
    name: "Google",
    url: "https://www.google.com",
    serverStatus: "online",
    statusCode: 200,
    lastChecked: new Date(),
  },
  {
    id: 2,
    name: "BubbleGun",
    url: "https://www.bubbleGunsnazz.com",
    serverStatus: "not checked",
    statusCode: null,
    lastChecked: null,
  },
];

app.get("/", (req, res) => {
  res.redirect("/websites");
});

app.get("/websites", (req, res) => {
  res.render("index.ejs", { websites });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
