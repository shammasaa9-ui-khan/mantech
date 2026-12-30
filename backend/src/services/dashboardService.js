const { connectToDatabase, isConfigured } = require('../config/db');
const {
  Project,
  Asset,
  Statement,
  Inquiry,
  Faq,
  Testimonial,
} = require('../models');

/**
 * Service to fetch dashboard data from MongoDB via Mongoose
 */
class DashboardService {
  /**
   * Clamp and validate pagination limit to prevent excessive DB fetches
   */
  sanitizeLimit(limit, defaultLimit = 5, maxLimit = 50) {
    const parsed = Number.parseInt(limit, 10);
    if (!Number.isFinite(parsed) || parsed <= 0) return defaultLimit;
    return Math.min(parsed, maxLimit);
  }

  /**
   * Get summary statistics from MongoDB collections
   */
  async getStats() {
    if (!isConfigured()) {
      return {
        totalAssets: 0,
        totalProjects: 0,
        majorProjects: 0,
        totalStatements: 0,
        contactMessages: 0,
        unreadMessages: 0,
        totalFaqs: 0,
        totalTestimonials: 0,
        websiteSections: 8,
      };
    }

    await connectToDatabase();

    const [
      totalAssets,
      totalProjects,
      majorProjects,
      totalStatements,
      contactMessages,
      unreadMessages,
      totalFaqs,
      totalTestimonials,
    ] = await Promise.all([
      Asset.countDocuments(),
      Project.countDocuments(),
      Project.countDocuments({ isMajor: true }),
      Statement.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ isRead: false }),
      Faq.countDocuments(),
      Testimonial.countDocuments(),
    ]);

    return {
      totalAssets,
      totalProjects,
      majorProjects,
      totalStatements,
      contactMessages,
      unreadMessages,
      totalFaqs,
      totalTestimonials,
      websiteSections: 8,
    };
  }

  /**
   * Get recent projects from MongoDB
   */
  async getRecentProjects(limit = 5) {
    if (!isConfigured()) return [];
    const safeLimit = this.sanitizeLimit(limit);
    await connectToDatabase();

    const docs = await Project.find()
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .lean();

    return docs.map((p) => ({
      id: String(p._id),
      title: p.title,
      category: p.category || 'HDD',
      status: p.status || 'Completed',
      is_major: Boolean(p.isMajor),
      created_at: p.createdAt ? new Date(p.createdAt).toISOString() : undefined,
    }));
  }

  /**
   * Get recent assets from MongoDB
   */
  async getRecentAssets(limit = 5) {
    if (!isConfigured()) return [];
    const safeLimit = this.sanitizeLimit(limit);
    await connectToDatabase();

    const docs = await Asset.find()
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .lean();

    return docs.map((a) => ({
      id: String(a._id),
      title: a.title,
      type: 'Image',
      category: a.category,
      file_url: a.image,
      created_at: a.createdAt ? new Date(a.createdAt).toISOString() : undefined,
    }));
  }

  /**
   * Get recent inquiries / contact messages from MongoDB
   */
  async getRecentMessages(limit = 5) {
    if (!isConfigured()) return [];
    const safeLimit = this.sanitizeLimit(limit);
    await connectToDatabase();

    const docs = await Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .lean();

    return docs.map((m) => ({
      id: String(m._id),
      name: m.name,
      email: m.email || m.phone || 'No contact info',
      subject: m.service
        ? `[${String(m.source).toUpperCase()}] ${m.service}`
        : `[${String(m.source).toUpperCase()}] Inquiry`,
      message: m.message,
      is_read: Boolean(m.isRead),
      created_at: m.createdAt ? new Date(m.createdAt).toISOString() : undefined,
    }));
  }

  /**
   * Get website content sections status
   */
  async getWebsiteSections() {
    const stats = await this.getStats();
    return [
      { key: 'services', name: 'What We Do (Services)', status: 'Live & Editable' },
      { key: 'about', name: 'About Us & Mission', status: 'Live & Editable' },
      { key: 'statements', name: 'Statements & SOPs', status: `${stats.totalStatements} Active` },
      { key: 'projects', name: 'Projects Showcase', status: `${stats.totalProjects} Projects` },
      { key: 'assets', name: 'Assets & Fleet', status: `${stats.totalAssets} Assets` },
      { key: 'faqs', name: 'FAQs & Testimonials', status: `${stats.totalFaqs} FAQs • ${stats.totalTestimonials} Reviews` },
    ];
  }

  /**
   * Complete overview combining all sections
   */
  async getOverview() {
    const [stats, recentProjects, recentAssets, recentMessages, websiteSections] =
      await Promise.all([
        this.getStats(),
        this.getRecentProjects(5),
        this.getRecentAssets(5),
        this.getRecentMessages(5),
        this.getWebsiteSections(),
      ]);

    return {
      stats,
      recentProjects,
      recentAssets,
      recentMessages,
      websiteSections,
      isDatabaseConnected: isConfigured(),
    };
  }
}

module.exports = new DashboardService();
