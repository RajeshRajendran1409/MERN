const mongoose = require("mongoose");
const Student = require("../models/student.model");
const cloudinary = require("../config/cloudinary");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "student_profiles",
        resource_type: "image"
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
    uploadStream.end(fileBuffer);
  });
};

const destroyCloudinaryImage = async (publicId) => {
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId).catch(console.error);
};

const applyStudentUpdate = async (id, updates, file, removeImage = false) => {
  const existingStudent = await Student.findById(id);
  if (!existingStudent) {
    return { notFound: true, student: null };
  }

  let imageData = null;
  try {
    if (file) {
      imageData = await uploadToCloudinary(file.buffer);
      updates.profile_image = imageData.secure_url;
      updates.image_public_id = imageData.public_id;
    } else if (removeImage) {
      updates.profile_image = "";
      updates.image_public_id = "";
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      await destroyCloudinaryImage(imageData?.public_id);
      return { notFound: true, student: null };
    }

    if ((imageData || removeImage) && existingStudent.image_public_id) {
      await destroyCloudinaryImage(existingStudent.image_public_id);
    }

    return { notFound: false, student: updatedStudent };
  } catch (err) {
    await destroyCloudinaryImage(imageData?.public_id);
    throw err;
  }
};

const getAllStudents = async (req, res, next) => {
  try {
    const { search, year } = req.query;
    const filter = {};

    if (search && String(search).trim()) {
      const escaped = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [{ name: regex }, { course: regex }];
    }

    if (year !== undefined && String(year).trim() !== "") {
      const parsedYear = Number(year);
      if (Number.isInteger(parsedYear)) {
        filter.year = parsedYear;
      }
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (err) {
    next(err);
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  let imageData = null;

  try {
    const { name, course, year } = req.body;
    if (req.file) {
      imageData = await uploadToCloudinary(req.file.buffer);
    }
    const newStudent = await Student.create({
      name,
      course,
      year,
      profile_image: imageData?.secure_url || "",
      image_public_id: imageData?.public_id || ""
    });
    res.status(201).json({
      success: true,
      message: "Student created successfully.",
      data: newStudent
    });
  } catch (err) {
    await destroyCloudinaryImage(imageData?.public_id);
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }

    const { name, course, year, remove_image } = req.body;
    const removeImage = remove_image === "true" || remove_image === true;
    const { notFound, student } = await applyStudentUpdate(
      id,
      { name, course, year },
      req.file,
      removeImage
    );

    if (notFound) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: student
    });
  } catch (err) {
    next(err);
  }
};

const patchStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }

    const body = req.body || {};
    const updates = {};
    const removeImage = body.remove_image === "true" || body.remove_image === true;

    if (body.name !== undefined) {
      if (typeof body.name !== "string" || body.name.trim().length < 2) {
        return res.status(400).json({
          success: false,
          message: "Name must be at least 2 characters."
        });
      }
      updates.name = body.name.trim();
    }
    if (body.course !== undefined) {
      if (typeof body.course !== "string" || body.course.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Course cannot be empty."
        });
      }
      updates.course = body.course.trim();
    }
    if (body.year !== undefined) {
      if (
        body.year === null ||
        typeof body.year === "boolean" ||
        String(body.year).trim() === ""
      ) {
        return res.status(400).json({
          success: false,
          message: "Year must be a whole number between 1 and 5."
        });
      }
      const parsedYear = Number(body.year);
      if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > 5) {
        return res.status(400).json({
          success: false,
          message: "Year must be a whole number between 1 and 5."
        });
      }
      updates.year = parsedYear;
    }

    if (!req.file && !removeImage && Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update."
      });
    }

    const { notFound, student } = await applyStudentUpdate(
      id,
      updates,
      req.file,
      removeImage
    );

    if (notFound) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: student
    });
  } catch (err) {
    next(err);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} not found.`
      });
    }

    await destroyCloudinaryImage(deletedStudent.image_public_id);

    res.status(200).json({
      success: true,
      message: "Student deleted successfully.",
      data: deletedStudent
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
};
