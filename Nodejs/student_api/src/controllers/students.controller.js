const mongoose = require("mongoose");

const Student = require("../models/student.model");

const cloudinary=require("../config/cloudinary");

const upload_to_coludinary=(file_bufferr)=>{
  return new Promise((resolve,reject)=>{
      const upload_stream=cloudinary.uploader.upload_stream({
        folder:"student_profiles",
        resource_type:"image"
      },
      (error,result)=>{
        if(error){
          reject(error);
        }
        else{
          resolve(result);
        }
      }
    );
    upload_stream.end(file_bufferr);
  });
};

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);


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
  let image_data = null; 
  try {

    const { name, course, year } = req.body;
    if(req.file){
      image_data=await upload
    }

    const newStudent = await Student.create({

      name,

      course,

      year

    });

    res.status(201).json({

      success: true,

      message: "studentdata created ",

      data: newStudent

    });

  } catch (err) {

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

    const updatedStudent = await Student.findByIdAndUpdate(

      id,

      { name, course, year },

      { new: true, runValidators: true }

    );

    if (!updatedStudent) {

      return res.status(404).json({

        success: false,

        message: `Student id ${id} not found.`

      });

    }

    res.status(200).json({

      success: true,

      message: "data updated",

      data: updatedStudent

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

    const updatedStudent = await Student.findByIdAndUpdate(

      id,

      { $set: req.body },

      { new: true, runValidators: true }

    );

    if (!updatedStudent) {

      return res.status(404).json({

        success: false,

        message: `Student id ${id} not found.`

      });

    }

    res.status(200).json({

      success: true,

      message: "data updated",

      data: updatedStudent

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


