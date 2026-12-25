import {
  Fatwa,
  Donation,
  Application,
  CourseRegistration,
  MediaPost,
  Project,
} from '../models/index.js';

export async function getOverview(req, res, next) {
  try {
    const role = req.user.role;

    // Strictly isolated overview for Women's Vocational Course Coordinator
    if (role === 'women_courses_coord') {
      const [pendingCourses, enrolledCourses, completedCourses, totalCourses] =
        await Promise.all([
          CourseRegistration.countDocuments({ status: 'pending' }),
          CourseRegistration.countDocuments({ status: 'enrolled' }),
          CourseRegistration.countDocuments({ status: 'completed' }),
          CourseRegistration.countDocuments(),
        ]);

      return res.json({
        role,
        stats: {
          pendingCourses,
          enrolledCourses,
          completedCourses,
          totalCourses,
        },
      });
    }

    const [
      pendingFatawa,
      publishedFatawa,
      pendingDonations,
      verifiedDonationsAgg,
      newApplications,
      pendingCourses,
      publishedMedia,
      activeProjects,
    ] = await Promise.all([
      Fatwa.countDocuments({ status: { $in: ['pending', 'in_review'] } }),
      Fatwa.countDocuments({ status: 'published', isPublic: true }),
      Donation.countDocuments({ status: 'pending_verification' }),
      Donation.aggregate([
        { $match: { status: 'verified' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Application.countDocuments({ status: 'new' }),
      CourseRegistration.countDocuments({ status: 'pending' }),
      MediaPost.countDocuments({ isPublished: true }),
      Project.countDocuments({ status: 'active' }),
    ]);

    return res.json({
      role,
      stats: {
        pendingFatawa,
        publishedFatawa,
        pendingDonations,
        verifiedDonationsTotal: verifiedDonationsAgg[0]?.total || 0,
        newApplications,
        pendingCourses,
        publishedMedia,
        activeProjects,
      },
    });
  } catch (err) {
    return next(err);
  }
}
