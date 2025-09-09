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
      return this.role === 'vendor';
    }
  },
  
  membershipDuration: {
    type: String,
    enum: ['6 months', '1 year', '2 years'],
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
      let days;
      switch(this.membershipDuration) {
        case '1 year': days = 365; break;
        case '2 years': days = 730; break;
        default: days = 180; // 6 months
      }
      return new Date(startDate.getTime() + (days * 24 * 60 * 60 * 1000));
    }
  }
}, {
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