    const globalErrorHanlder =(err,req,res,next)=>{
        return res.status(err.statusCode||500).json({
            msg:err.message ||"internal error"
        })
    }
    export default globalErrorHanlder