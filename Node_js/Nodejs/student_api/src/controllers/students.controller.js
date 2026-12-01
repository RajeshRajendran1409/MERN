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

const applyStudentUpdate = async (id, updates, file) => {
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

    if (imageData && existingStudent.image_public_id) {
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

    const students = await Student.find();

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
      message: "studentdata created ",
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
        message: "Invalid student id"
      });
    }

    const { name, course, year } = req.body;
    const { notFound, student } = await applyStudentUpdate(
      id,
      { name, course, year },
      req.file
    );

    if (notFound) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: "data updated",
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
        message: "Invalid student id"
      });
    }

    const body = req.body || {};
    const updates = {};

    if (body.name !== undefined) {
      updates.name = body.name;
    }
    if (body.course !== undefined) {
      updates.course = body.course;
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
      updates.year = Number(body.year);
    }

    if (!req.file && Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update."
      });
    }

    const { notFound, student } = await applyStudentUpdate(id, updates, req.file);

    if (notFound) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: "data updated",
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
        message: `Student id ${id} not found.`
      });
    }

    await destroyCloudinaryImage(deletedStudent.image_public_id);

    res.status(200).json({
      success: true,
      message: "data deleted",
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