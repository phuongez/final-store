import { isValidObjectId } from "mongoose";

function checkId(req, res, next) {
  if (isValidObjectId(req.params.id)) {
    next();
  } else {
    res.status(400);
    throw new Error("Invalid ID");
  }
}

export default checkId;
