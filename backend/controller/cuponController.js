const Coupon = require("../models/CuponModel");
const asyncHandler = require("express-async-handler");

const createCupon = asyncHandler(async (req, res) => {
  try {
    const newCoupon = await Coupon.create(req.body);
    res.json(newCoupon);
  } catch (error) {
    throw new Error(error);
  }
});

const getAllCupons = asyncHandler(async (req, res) => {
  try {
    const coupons = await Coupon.find();
    res.json(coupons);
  } catch (error) {
    throw new Error(error);
  }
});

const updateCupon = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    const coupons = await Coupon.findByIdAndUpdate(id, req.body, { new: true });
    res.json(coupons);
  } catch (error) {
    throw new Error(error);
  }
});
const deleteCupon = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    const coupons = await Coupon.findByIdAndDelete(id);
    res.json(coupons);
  } catch (error) {
    throw new Error(error);
  }
});
module.exports = { createCupon, getAllCupons, updateCupon, deleteCupon };
