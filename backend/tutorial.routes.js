module.exports = (app) => {
  const router = require("express").Router();

  router.get("/", (req, res) => {
    res.json({ message: "Tutorials API working" });
  });

  app.use("/tutorials", router);
};
