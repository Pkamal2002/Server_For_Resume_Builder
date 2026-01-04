
import ai from "../config/ai.js";
import Resume from "../models/Resume.model.js";

// controller for enhancing a resume's professional summary
// POST: /api/ai/enhance-pro-sum



export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const {userContent} = req.body;

    if(!userContent){
      return res.status(400).json({message: "Please provide user content"})
    }

    await ai.chat.completions.create({
        model: process.env.OPENAI_MODEL,
        messages: [
          {
            role: "system",
            content: `You are an expert in resume writing. Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentence also higlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. And only return text no options or anything else. `,
          },
          {
            role: "user",
            content: userContent,
          },
        ],
      }).then((response) => {
        return res.status(201).json({ message: response.choices[0].message.content });
      }).catch((error) => {
        return res.status(400).json({ message: error.message });
      });
    
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for enhancing a resume's job description
// POST: /api/ai/enhance-job-desc

export const enhanceJobDescription = async (req, res) => {
  try {
    const {userContent} = req.body;

    if(!userContent){
      return res.status(400).json({message: "Please provide user content"})
    }

    await ai.chat.completions.create({
        model: process.env.OPENAI_MODEL,
        messages: [
          {
            role: "system",
            content: `You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be 1-2 sentence also higlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. And only return text no options or anything else. `,
          },
          {
            role: "user",
            content: userContent,
          },
        ],
      }).then((response) => {
        return res.status(201).json({ message: response.choices[0].message.content });
      }).catch((error) => {
        return res.status(400).json({ message: error.message });
      });

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// controller for uploading a resume to database
// POST: /api/ai/upload-resume

export const uploadResume = async (req, res) => {
  try {
    const {resumeText, title} = req.body;
    const userId = req.userId;

    if(!resumeText){
      return res.status(400).json({message: "Please provide resume text"})
    }
    const systemPrompt  = "You are an expert AI Agent to extract data from resume."
    const userPrompt = `extract data from this resume: ${resumeText}.
    Provide data in the following JSON format with no additional text before or after:
    {
     userId:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
        title:{type:String, default:'Untitled Resume'},
        public:{type:Boolean, default:false},
        template:{type:String, default:'classic'},
        accent_color:{type:String, default:'#3B82F6'},
       professional_summary:{type:String, default:''},
        skills:[{type:String}],
        personal_info:{
            image:{type:String, default:''},
            full_name:{type:String, default:''},
            profession:{type:String, default:''},
            email:{type:String, default:''},
            phone:{type:String, default:''},
            address:{type:String, default:''},
            linkedin:{type:String, default:''},
            // github:{type:String, default:''},
            website:{type:String, default:''},
        },
        experience:[{
            company:{type:String},
            position:{type:String},
            start_date:{type:String},
            end_date:{type:String},
            description:{type:String},
            is_current:{type:Boolean, default:false},
        }],
        education:[{
            institution:{type:String},
            degree:{type:String},
            field:{type:String},
            graduation_date:{type:String},
            gpa:{type:String},
        }],
        projects:[{
            name:{type:String},
            type:{type:String},
            description:{type:String},
        }]
    }
    `

    

   const response =  await ai.chat.completions.create({
        model: process.env.OPENAI_MODEL,
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
        response_format:{type:'json_object'}
      })
      const extractedData = response.choices[0].message.content;
      const parsedData = JSON.parse(extractedData);
      const newResume = await Resume.create({
        userId,
        title,
        ...parsedData
      })
      return res.status(201).json({resumeId: newResume._id });

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};