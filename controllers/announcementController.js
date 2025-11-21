const Announcement = require('../models/Announcement');

exports.getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .populate('owner', 'name email')
      .populate('car')
      .populate('resources');
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('car')
      .populate('resources');
    if (!announcement) return res.status(404).json({ message: "Not found" });
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createAnnouncement = async (req, res) => {
  try {
    const announcement = new Announcement(req.body);
    await announcement.save();
    res.status(201).json(announcement);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    res.json(announcement);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteAnnouncement = async (req, res) => {
  try {
    const result = await Announcement.findByIdAndDelete(req.params.id);
    res.json({ deleted: result });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.archiveCar = async (req, res) => {
  const car = await Car.findByIdAndUpdate(req.params.id, { status: 'archived' }, { new: true });
  res.json(car);
};
