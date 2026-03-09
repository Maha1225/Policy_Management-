const Policy = require("../models/Policy");

exports.createPolicy = async (req, res) => {
  try {

    const { startDate, endDate } = req.body;

    if (new Date(endDate) <= new Date(startDate)) {
      return res.status(400).json({
        message: "End date must be after start date"
      });
    }

    const policy = new Policy(req.body);

    await policy.save();

    res.status(201).json(policy);

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Policy number already exists"
      });
    }

    res.status(500).json({ message: error.message });
  }
};


exports.getPolicies = async (req, res) => {
  try {

    const { policyType, isActive, page = 1, limit = 5 } = req.query;

    let filter = {};

    if (policyType) {
      filter.policyType = policyType;
    }

    if (isActive) {
      filter.isActive = isActive;
    }

    const policies = await Policy.find(filter)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json(policies);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getPolicyById = async (req, res) => {
  try {

    const policy = await Policy.findById(req.params.id);

    if (!policy) {
      return res.status(404).json({
        message: "Policy not found"
      });
    }

    res.json(policy);

  } catch (error) {
    res.status(400).json({
      message: "Invalid ID"
    });
  }
};


exports.updatePolicy = async (req, res) => {
  try {

    const policy = await Policy.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!policy) {
      return res.status(404).json({
        message: "Policy not found"
      });
    }

    res.json(policy);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


exports.deletePolicy = async (req, res) => {
  try {

    const policy = await Policy.findByIdAndDelete(req.params.id);

    if (!policy) {
      return res.status(404).json({
        message: "Policy not found"
      });
    }

    res.json({
      message: "Policy deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: "Invalid ID"
    });
  }
};