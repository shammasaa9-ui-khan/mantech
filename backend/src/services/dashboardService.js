const { supabase, isConfigured } = require('../config/db');
const { TABLES } = require('../models');

/**
 * Service to fetch dashboard data from Supabase or return clean zero/empty state
 */
class DashboardService {
  /**
   * Helper to safely get count of a table
   */
  async getTableCount(tableName, filterFn = null) {
    if (!isConfigured()) return 0;
    try {
      let query = supabase.from(tableName).select('*', { count: 'exact', head: true });
      if (filterFn) {
        query = filterFn(query);
      }
      const { count, error } = await query;
      if (error) {
        // Table might not exist yet
        return 0;
      }
      return count || 0;
    } catch {
      return 0;
    }
  }

  /**
   * Get 6 summary statistics
   */
  async getStats() {
    const [
      totalAssets,
      totalProjects,
      majorProjects,
      totalStatements,
      contactMessages,
      websiteSections
    ] = await Promise.all([
      this.getTableCount(TABLES.ASSETS),
      this.getTableCount(TABLES.PROJECTS),
      this.getTableCount(TABLES.PROJECTS, (q) => q.eq('is_major', true)),
      this.getTableCount(TABLES.STATEMENTS),
      this.getTableCount(TABLES.CONTACT_MESSAGES),
      this.getTableCount(TABLES.CONTENT_SECTIONS)
    ]);

    return {
      totalAssets,
      totalProjects,
      majorProjects,
      totalStatements,
      contactMessages,
      websiteSections
    };
  }

  /**
   * Get recent projects (empty array if no data)
   */
  async getRecentProjects(limit = 5) {
    if (!isConfigured()) return [];
    try {
      const { data, error } = await supabase
        .from(TABLES.PROJECTS)
        .select('id, title, category, status, is_major, created_at, updated_at')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data) return [];
      return data;
    } catch {
      return [];
    }
  }

  /**
   * Get recent assets (empty array if no data)
   */
  async getRecentAssets(limit = 5) {
    if (!isConfigured()) return [];
    try {
      const { data, error } = await supabase
        .from(TABLES.ASSETS)
        .select('id, title, type, category, file_url, created_at')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data) return [];
      return data;
    } catch {
      return [];
    }
  }

  /**
   * Get recent contact messages (empty array if no data)
   */
  async getRecentMessages(limit = 5) {
    if (!isConfigured()) return [];
    try {
      const { data, error } = await supabase
        .from(TABLES.CONTACT_MESSAGES)
        .select('id, name, email, subject, message, is_read, created_at')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data) return [];
      return data;
    } catch {
      return [];
    }
  }

  /**
   * Get website content sections status
   */
  async getWebsiteSections() {
    if (!isConfigured()) {
      return [
        { key: 'hero', name: 'Hero Section', status: 'Ready for config' },
        { key: 'about', name: 'About Us Section', status: 'Ready for config' },
        { key: 'statements', name: 'Statements & Vision', status: 'Ready for config' },
        { key: 'projects', name: 'Projects Showcase', status: 'Ready for config' },
        { key: 'assets', name: 'Assets & Resources', status: 'Ready for config' },
        { key: 'contact', name: 'Contact Form', status: 'Ready for config' }
      ];
    }
    try {
      const { data, error } = await supabase
        .from(TABLES.CONTENT_SECTIONS)
        .select('id, key, name, status, updated_at');

      if (error || !data || data.length === 0) {
        return [
          { key: 'hero', name: 'Hero Section', status: 'Ready for config' },
          { key: 'about', name: 'About Us Section', status: 'Ready for config' },
          { key: 'statements', name: 'Statements & Vision', status: 'Ready for config' },
          { key: 'projects', name: 'Projects Showcase', status: 'Ready for config' },
          { key: 'assets', name: 'Assets & Resources', status: 'Ready for config' },
          { key: 'contact', name: 'Contact Form', status: 'Ready for config' }
        ];
      }
      return data;
    } catch {
      return [];
    }
  }

  /**
   * Complete overview combining all sections
   */
  async getOverview() {
    const [stats, recentProjects, recentAssets, recentMessages, websiteSections] = await Promise.all([
      this.getStats(),
      this.getRecentProjects(5),
      this.getRecentAssets(5),
      this.getRecentMessages(5),
      this.getWebsiteSections()
    ]);

    return {
      stats,
      recentProjects,
      recentAssets,
      recentMessages,
      websiteSections,
      isDatabaseConnected: isConfigured()
    };
  }
}

module.exports = new DashboardService();
