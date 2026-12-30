const mongoose = require('mongoose');

const { Schema } = mongoose;

const ProjectSchema = new Schema(
  {
    slNo: { type: Number, default: 1 },
    title: { type: String, required: true, trim: true },
    scope: { type: String, default: '' },
    client: { type: String, default: '' },
    contractor: { type: String, default: '' },
    duration: { type: String, default: '' },
    certificate: { type: String, default: 'YES' },
    category: { type: String, default: 'HDD' },
    isMajor: { type: Boolean, default: false },
    status: { type: String, default: 'Completed' },
  },
  { timestamps: true }
);

const AssetSchema = new Schema(
  {
    number: { type: String, default: '01' },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: 'HEAVY DRILLING MACHINERY' },
    filterGroup: { type: String, default: 'Drilling Machinery' },
    description: { type: String, default: '' },
    image: { type: String, default: '/images/assets/m1.webp' },
    specs: { type: [String], default: [] },
  },
  { timestamps: true }
);

const StatementSubsectionSchema = new Schema(
  {
    heading: { type: String, default: '' },
    text: { type: String, required: true },
  },
  { _id: false }
);

const StatementSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    intro: { type: String, default: '' },
    bullets: { type: [String], default: [] },
    subsections: { type: [StatementSubsectionSchema], default: [] },
    outro: { type: String, default: '' },
  },
  { timestamps: true }
);

const InquirySchema = new Schema(
  {
    source: {
      type: String,
      enum: ['contact', 'direct_inquiry', 'faq', 'quote'],
      default: 'contact',
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
    service: { type: String, default: '' },
    message: { type: String, required: true },
    newsletter: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['new', 'read', 'replied', 'archived'],
      default: 'new',
    },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const FaqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const TestimonialSchema = new Schema(
  {
    brand: { type: String, required: true, trim: true },
    brandIcon: { type: String, default: 'apex' },
    headline: { type: String, required: true },
    quote: { type: String, required: true },
    author: { type: String, required: true },
    role: { type: String, default: '' },
    image: { type: String, default: '/images/testimonials/client-executive-1.webp' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const SiteContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

const AdminUserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['super_admin', 'admin'], default: 'super_admin' },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = {
  Project: mongoose.models.Project || mongoose.model('Project', ProjectSchema),
  Asset: mongoose.models.Asset || mongoose.model('Asset', AssetSchema),
  Statement: mongoose.models.Statement || mongoose.model('Statement', StatementSchema),
  Inquiry: mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema),
  Faq: mongoose.models.Faq || mongoose.model('Faq', FaqSchema),
  Testimonial: mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema),
  SiteContent: mongoose.models.SiteContent || mongoose.model('SiteContent', SiteContentSchema),
  AdminUser: mongoose.models.AdminUser || mongoose.model('AdminUser', AdminUserSchema),
};
