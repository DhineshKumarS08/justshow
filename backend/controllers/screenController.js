const Screen = require("../models/Screen");

exports.addScreen = async (req, res) => {
  try {
    const screen = new Screen(req.body);
    await screen.save();
    res.json({ message: "Screen added successfully", screen });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add screen" });
  }
};

exports.getScreens = async (req, res) => {
  try {
    const { theatreId } = req.params;
    const screens = await Screen.find({ theatre: theatreId });
    res.json(screens);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch screens" });
  }
};
