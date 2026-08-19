import cloudinary from '../config/cloudinary.js';
import User from '../models/User.js';

function streamUpload(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'finance-tracker/profile-pictures' },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );
    stream.end(buffer);
  });
}

// POST /upload/profile-picture
export async function uploadProfilePicture(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const result = await streamUpload(req.file.buffer);

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profilePicture: result.secure_url },
      { new: true }
    ).select('-password');

    res.json({ profilePicture: user.profilePicture, user });
  } catch (err) {
    next(err);
  }
}
