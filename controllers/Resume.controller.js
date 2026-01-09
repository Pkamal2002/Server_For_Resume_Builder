import imageKit from "../config/imageKit.js";
import Resume from "../models/Resume.model.js";
import fs from "fs";

// controller for creating a new resume
// POST: /api/resumes/create

export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    // create new resume
    const newResume = await Resume.create({ userId, title });

    //return success message
    return res
      .status(201)
      .json({ message: "Resume created successfully", resume: newResume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for deleting a resume
// DELETE: /api/resumes/delete

export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    // create new resume
    const deletedResume = await Resume.findOneAndDelete({
      userId,
      _id: resumeId,
    });

    //return success message
    return res
      .status(201)
      .json({ message: "Resume deleted successfully", resume: deletedResume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// get user resume by id
// GET: /api/resumes/get

export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const  {resumeId}  = req.params
    // console.log(resumeId, userId)

    // create new resume
    const resume = await Resume.findOne({ _id: resumeId });
    if (!resume) {
      return res.status(400).json({ message: "Resume not found" });
    }
    // console.log(resume)

    //return success message
    resume.__v = undefined;
    resume.createdAt = undefined;
    resume.updatedAt = undefined;
    return res.status(201).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// get resume by id public
// GET: /api/resumes/public

export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;

    // create new resume
    const resume = await Resume.findOne({ public: true, _id: resumeId });
    if (!resume) {
      return res.status(400).json({ message: "Resume not found" });
    }

    //return success message
    resume.__v = undefined;
    resume.createdAt = undefined;
    resume.updatedAt = undefined;
    return res.status(201).json({ resume });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for updating a resume
// PUT: /api/resumes/update

// export const updateResume = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { resumeId, resumeData, removeBackground } = req.body;
//     const image = req.files;
//     console.log(req.file)
//     console.log({image})

//     let resumeDataCopy;
//     if(typeof resumeData === 'string'){
//       resumeDataCopy = await JSON.parse(resumeData)
//     }
//     else{
//       resumeDataCopy = structuredClone(resumeData)
//     }

//     if (image) {
//       const imageBufferData = fs.createReadStream(image.path);
//       console.log(image)

//       const response = await imageKit.files.upload({
//         file: imageBufferData,
//         fileName: "resume,png",
//         folder: "user-resume",
//         transformation: {
//           pre:
//             "w-300, h-300, fo-face, z-0.75" +
//             (removeBackground ? "e.bgremove" : ""),
//         },
//       });
//       resumeDataCopy.personal_info.image = response.url;

//       const resume = await Resume.findByIdAndUpdate(
//         { userId, _id: resumeId },
//         resumeDataCopy,
//         { new: true }
//       );
//       return res.status(201).json({ message: "Saved successfully", resume });
//     }
//     else{
//       const resume = await Resume.findByIdAndUpdate(
//         { userId, _id: resumeId },
//         resumeDataCopy,
//         { new: true }
//       );
//       return res.status(201).json({ message: "Saved successfully", resume });
//     }

//   } catch (error) {
//     return res.status(400).json({ message: error.message });
//   }
// };


export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData, removeBackground } = req.body;
    const image = req.file; // ✅ FIXED

    // console.log("FILE:", image);

    const resumeDataCopy =
      typeof resumeData === "string"
        ? JSON.parse(resumeData)
        : structuredClone(resumeData);

    // ✅ IF IMAGE EXISTS
    if (image) {
      const imageBufferData = fs.createReadStream(image.path);

      const response = await imageKit.files.upload({
        file: imageBufferData,
        fileName: image.originalname,
        folder: "user-resume",
        transformation: {
          pre:
            "w-300,h-300,fo-face,z-0.75" +
            (removeBackground ? ",e-bgremove" : ""),
        },
      });

      resumeDataCopy.personal_info.image = response.url;
    }

    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      resumeDataCopy,
      { new: true }
    );

    return res
      .status(200)
      .json({ message: "Saved successfully", resume });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

