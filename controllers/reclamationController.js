const Reclamation = require('../models/Reclamation');
const Announcement = require('../models/Announcement');
const User = require('../models/User');

exports.getReclamations = async (req, res) => {
  try {
    const { status, priority } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const reclamations = await Reclamation.find(filter)
      .populate('user', 'name email')
      .populate('announcement', 'title price owner')
      .populate('comments.author', 'name email role')
      .sort({ dateCreated: -1 });
    
    res.json(reclamations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getReclamationById = async (req, res) => {
  try {
    const reclamation = await Reclamation.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('announcement', 'title price car')
      .populate('comments.author', 'name email role')
      .populate('attachments');
    
    if (!reclamation) return res.status(404).json({ message: "Reclamation not found" });
    res.json(reclamation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createReclamation = async (req, res) => {
  try {
    const { subject, description, announcement, type } = req.body;

    // Verify announcement exists
    const announcementExists = await Announcement.findById(announcement);
    if (!announcementExists) {
      return res.status(404).json({ error: "Announcement not found" });
    }

    const reclamation = new Reclamation({
      subject,
      description,
      user: req.user._id,
      announcement,
      type,
      status: 'open',
      priority: 'medium'
    });

    await reclamation.save();
    await reclamation.populate('user', 'name email');
    await reclamation.populate('announcement', 'title');

    res.status(201).json({
      message: "Reclamation created successfully",
      reclamation
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateReclamation = async (req, res) => {
  try {
    const { status, priority, resolution } = req.body;
    const updateData = {};

    if (status) updateData.status = status;
    if (priority) updateData.priority = priority;
    if (resolution) {
      updateData.resolution = {
        ...resolution,
        resolvedBy: req.user._id,
        resolutionDate: new Date()
      };
    }

    const reclamation = await Reclamation.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('user', 'name email').populate('announcement', 'title');

    if (!reclamation) return res.status(404).json({ message: "Reclamation not found" });

    res.json({
      message: "Reclamation updated successfully",
      reclamation
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteReclamation = async (req, res) => {
  try {
    const reclamation = await Reclamation.findByIdAndDelete(req.params.id);
    if (!reclamation) return res.status(404).json({ message: "Reclamation not found" });

    res.json({
      message: "Reclamation deleted successfully",
      deleted: reclamation
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "Comment text is required" });
    }

    const reclamation = await Reclamation.findById(req.params.id);
    if (!reclamation) return res.status(404).json({ message: "Reclamation not found" });

    const comment = {
      author: req.user._id,
      text: text.trim(),
      createdAt: new Date()
    };

    reclamation.comments.push(comment);
    await reclamation.save();
    await reclamation.populate('comments.author', 'name email role');

    res.status(201).json({
      message: "Comment added successfully",
      reclamation
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getMyReclamations = async (req, res) => {
  try {
    const reclamations = await Reclamation.find({ user: req.user._id })
      .populate('announcement', 'title price')
      .populate('comments.author', 'name email')
      .sort({ dateCreated: -1 });

    res.json(reclamations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

