
export const getCurrentUser = async(req, res)=>{
    try {
        const user = req.user;
        return res.status(200).json({success:true, message: user})
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}