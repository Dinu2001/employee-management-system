


export async function authorizeRole(...roles) {
    return (req, res,next) => {
        if(!roles.includes(req.employee.position)){
            return res.status(403).send("Not authorized");
        }

        next();
    }
}


