const Resource = require('../models/Resource');
const fs = require('fs');
const path = require('path');

exports.getResources = async (req, res) => {
  try {
    const resources = await Resource.find().populate('uploadedBy', 'name email');
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('uploadedBy', 'name email');
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createResource = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const resource = new Resource({
      url: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
      size: req.file.size,
      type: req.file.mimetype,
      uploadedBy: req.body.uploadedBy || req.user?._id,
      resourceType: req.body.resourceType || 'document',
      storage: {
        provider: 'local',
        key: req.file.path
      },
      isPublic: req.body.isPublic !== false
    });

    await resource.save();
    res.status(201).json(resource);
  } catch (error) {
    // Clean up uploaded file if resource creation fails
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }
    res.status(400).json({ error: error.message });
  }
};

exports.updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });

    // Delete file from disk
    if (resource.storage && resource.storage.key) {
      fs.unlink(resource.storage.key, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    const result = await Resource.findByIdAndDelete(req.params.id);
    res.json({ deleted: result, message: "Resource deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.incrementDownloadCount = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloadCount: 1 } },
      { new: true }
    );
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

