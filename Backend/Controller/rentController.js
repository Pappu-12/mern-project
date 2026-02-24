

const Rent = require("../model/Rent");
const mongoose = require("mongoose");


exports.addRent = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ msg: "Unauthorized: user not found" });
    }

    const { productId, rentPrice, startDate, endDate } = req.body;

    if (!productId || !rentPrice || !startDate || !endDate) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ msg: "Invalid product ID" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({ msg: "Invalid date format" });
    }

    if (start >= end) {
      return res.status(400).json({ msg: "End date must be after start date" });
    }

    const exists = await Rent.findOne({
      userId: req.user.id,
      productId,
      status: "Rented",
    });

    if (exists) {
      return res.status(400).json({ msg: "Product already rented" });
    }

    const rent = await Rent.create({
      userId: req.user.id,
      productId,
      rentPrice,
      startDate: start,
      endDate: end,
      status: "Rented",
    });

    res.status(201).json({ msg: "Product rented successfully", rent });
  } catch (err) {
    console.error("ADD RENT ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getMyRent = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ msg: "Unauthorized: user not found" });
    }

    const rents = await Rent.find({ userId: req.user.id }).populate("productId");

    const filtered = rents.filter(rent => rent.productId);

    const result = filtered.map(rent => {
      const start = rent.startDate ? new Date(rent.startDate) : new Date();
      const end = rent.endDate ? new Date(rent.endDate) : new Date();
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      return {
        ...rent.toObject(),
        days,
        totalAmount: days * (rent.rentPrice || 0),
      };
    });

    res.status(200).json(result);
  } catch (err) {
    console.error("GET MY RENT ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.confirmRent = async (req, res) => {
  try {
    const { address, phone } = req.body;

    if (!address || !phone) {
      return res.status(400).json({ msg: "Address and phone are required" });
    }

    const rent = await Rent.findById(req.params.id);

    if (!rent) return res.status(404).json({ msg: "Rent not found" });

    if (rent.userId.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized" });
    }

    rent.address = address;
    rent.phone = phone;
    rent.confirmed = true;
    rent.status = "Confirmed";

    await rent.save();

    res.json({ msg: "Rent confirmed successfully", rent });
  } catch (err) {
    console.error("CONFIRM RENT ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.removeRent = async (req, res) => {
  try {
    const rentId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(rentId)) {
      return res.status(400).json({ msg: "Invalid rent ID" });
    }

    const rent = await Rent.findById(rentId);
    if (!rent) return res.status(404).json({ msg: "Rent not found" });

    if (!req.user || !req.user.id) {
      return res.status(401).json({ msg: "Unauthorized: user not found" });
    }

    if (rent.userId.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized" });
    }

    rent.status = "Cancelled";
    rent.confirmed = false;
    await rent.save();

    res.json({ msg: "Rent removed successfully" });
  } catch (err) {
    console.error("REMOVE RENT ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.markRentDelivered = async (req, res) => {
  try {
    const rent = await Rent.findById(req.params.id);
    if (!rent) return res.status(404).json({ msg: "Rent not found" });

    rent.status = "Delivered Successfully";
    await rent.save();

    res.json({ msg: "Rent delivered", rent });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.trackRent = async (req, res) => {
  try {
    const rent = await Rent.findById(req.params.id).populate("productId");
    if (!rent) return res.status(404).json({ msg: "Rent not found" });

    res.json({
      type: "RENT",
      id: rent._id,
      status: rent.status,
      startDate: rent.startDate,
      endDate: rent.endDate,
      product: rent.productId
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


exports.getAllRentsAdmin = async (req, res) => {
  try {
    const rents = await Rent.find()
      .populate("userId", "name email")
      .populate("productId", "name price");

    res.json(rents);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};


