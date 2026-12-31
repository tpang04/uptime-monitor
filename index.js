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

app.get("/websites/new", (req, res) => {
  res.render("addwebsite.ejs");
});

app.post("/websites/new", (req, res) => {
  let site = req.body.url;
  if (!site.startsWith("https://") && !site.startsWith("http://")) {
    site = "https://" + site;
  }

  const data = {
    id: nextWebsiteID,
    name: req.body.websiteName,
    url: site,
    serverStatus: "not checked",
    statusCode: null,
    lastChecked: null,
  };

  websites.push(data);
  nextWebsiteID++;

  res.redirect("/websites");
});

app.post("/websites/:id/delete", (req, res) => {
  const websiteIndex = websites.findIndex(
    (website) => website.id === parseInt(req.params.id),
  );

  if (websiteIndex === -1) {
    res.status(404).send("Website not found.");
  } else {
    websites.splice(websiteIndex, 1);
    res.redirect("/websites");
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
