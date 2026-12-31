import express from "express";
import axios from "axios";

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
    serverStatus: "not checked",
    statusCode: null,
    lastChecked: null,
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

async function checkWebsite(website) {
  try {
    const response = await axios.get(website.url);

    website.statusCode = response.status;
    website.lastChecked = new Date();
    website.serverStatus = "online";
  } catch (error) {
    console.log("Failed to make request", error.message);
    website.lastChecked = new Date();
    website.serverStatus = "offline";

    if (error.response) {
      website.statusCode = error.response.status;
    } else website.statusCode = null;
  }
}

app.post("/websites/:id/check", async (req, res) => {
  const website = websites.find((site) => site.id === parseInt(req.params.id));

  if (website === undefined) {
    res.status(404).send("Website not found.");
  } else {
    await checkWebsite(website);
    res.redirect("/websites");
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
