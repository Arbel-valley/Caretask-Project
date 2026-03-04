import jwt from 'jsonwebtoken'


// worker authentication middleware
const authWorker = async (req,res,next) => {
    try {

        const wtoken = req.headers.wtoken;


        if (!wtoken) { 
            return res.json({success:false,message:'Not Authorized Login Again'})
        }
        const token_decode = jwt.verify(wtoken,process.env.JWT_SECRET)
        console.log("Decoded token:", token_decode);
        req.workerId = token_decode.id
        next()

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

export default authWorker