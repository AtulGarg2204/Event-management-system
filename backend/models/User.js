// ==================== models/User.js ====================
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['admin', 'vendor', 'user'],
    required: true
  },
  category: {
    type: String,
    enum: ['catering', 'florist', 'decoration', 'lighting'],
    required: function() {
      return this.role === 'vendor'; // Vendor has category
    }
  },
   membershipType: {
    type: String,
    enum: ['Basic', 'Premium', 'Gold'],
    default: 'Basic'
  },
  membershipDuration: {
    type: String,
    enum: ['6 months', '1 year'],
    default: '6 months'
  },
  membershipStartDate: {
    type: Date,
    default: Date.now
  },
  membershipEndDate: {
    type: Date,
    default: function() {
      const startDate = this.membershipStartDate || new Date();
      const duration = this.membershipDuration === '1 year' ? 365 : 180;
      return new Date(startDate.getTime() + (duration * 24 * 60 * 60 * 1000));
    }
  }
}, 
{
  timestamps: true
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
UserSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', UserSchema);