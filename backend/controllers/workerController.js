import workerModel from "../models/workerModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import appointmentModel from "../models/appointmentModel.js";

const changeAvailability = async (req, res) => {
  try {
    const  workerId  = req.workerId;

    const workData = await workerModel.findById(workerId);
    await workerModel.findByIdAndUpdate(workerId, {
      available: !workData.available,
    });
    res.json({ success: true, message: "Availability Changed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const workerList = async (req,res) => {
  try {

    const workers = await workerModel.find({}).select(['-password','-email'])

    res.json({success:true,workers})
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}

// API for worker Login
const loginWorker = async (req,res) => {

  try {

    const { email,password } = req.body
    const worker = await workerModel.findOne({email})

    if (!worker) {
      return res.json({success:false,message:'Invalid credentials'})
    }

    const isMatch = await bcrypt.compare(password, worker.password)

    if (isMatch) {
      
        const token = jwt.sign({id:worker._id},process.env.JWT_SECRET)
        res.json({success:true,token})

    } else {
        res.json({success:false,message:'Invalid credentials'})
    }
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }

}

// API to ger worker appoitments for worker panel
const appointmentsWorker = async(req,res)=>{
  try {

    const workerId = req.workerId
    const appointments = await appointmentModel.find({workId: req.workerId})

    res.json({success:true,appointments})
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}

export { changeAvailability,workerList, loginWorker, appointmentsWorker };
