notFound=(req,res,next)=>{
    return res.status(404).json({message:"Router Not Found"})
}
module.exports=notFound