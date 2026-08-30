import React, { useState } from 'react';
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Edit3,
  User,
  Clock,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { Report, ResolutionFeedback } from '../types';

interface ResolutionFeedbackCardProps {
  report: Report;
  onSubmitFeedback: (
    reportId: string,
    rating: number,
    comment: string,
    reporterName?: string,
    tags?: string[]
  ) => Promise<void>;
  onResolutionVote: (reportId: string, vote: 'up' | 'down') => Promise<void>;
  isReporter?: boolean;
}

const SATISFACTION_TAGS = [
  '⚡ Fast Turnaround',
  '✨ Cleaned Up Debris',
  '🛠️ High Quality Craftsmanship',
  '🛡️ Hazard Fully Removed',
  '🚗 Smooth Surface / Pavement',
  '💡 Restored Illumination',
  '👍 Professional Field Crew',
];

const RATING_LABELS: Record<number, string> = {
  1: 'Very Unsatisfied — Repair is substandard or hazard remains',
  2: 'Unsatisfied — Needs rework or cleanup',
  3: 'Acceptable — Adequate fix completed',
  4: 'Good — Well executed and safe',
  5: 'Excellent — Flawless workmanship & fast turnaround!',
};

export const ResolutionFeedbackCard: React.FC<ResolutionFeedbackCardProps> = ({
  report,
  onSubmitFeedback,
  onResolutionVote,
  isReporter = true,
}) => {
  const existingFeedback = report.resolutionFeedback;

  // Form state
  const [rating, setRating] = useState<number>(existingFeedback?.rating || 5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState<string>(existingFeedback?.comment || '');
  const [reporterName, setReporterName] = useState<string>(
    existingFeedback?.reporterName || report.reporter?.name || 'Citizen Reporter'
  );
  const [selectedTags, setSelectedTags] = useState<string[]>(
    existingFeedback?.tags || ['⚡ Fast Turnaround', '🛠️ High Quality Craftsmanship']
  );
  const [isEditing, setIsEditing] = useState<boolean>(!existingFeedback);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isVoting, setIsVoting] = useState<boolean>(false);

  // Community votes
  const upvotes = report.resolutionUpvotes ?? 0;
  const downvotes = report.resolutionDownvotes ?? 0;
  const totalVotes = upvotes + downvotes;
  const approvalPercent = totalVotes > 0 ? Math.round((upvotes / totalVotes) * 100) : 100;

  // User's own vote state
  const userVote = report.resolutionVotedBy ? report.resolutionVotedBy['usr_current_user'] : undefined;

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmitFeedback(report.id, rating, comment, reporterName, selectedTags);
      setIsEditing(false);
    } catch (err) {
      console.error('Error submitting feedback:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVote = async (vote: 'up' | 'down') => {
    setIsVoting(true);
    try {
      await onResolutionVote(report.id, vote);
    } catch (err) {
      console.error('Error voting:', err);
    } finally {
      setIsVoting(false);
    }
  };

  const activeRating = hoverRating !== null ? hoverRating : rating;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-5 shadow-xs text-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-gray-200 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">
              Citizen Resolution Feedback & Community Audit
            </h4>
            <p className="text-xs text-gray-500">
              Reporter rating and public community verification of completed infrastructure repairs.
            </p>
          </div>
        </div>

        {existingFeedback && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-semibold text-gray-700 transition shadow-xs"
          >
            <Edit3 className="w-3.5 h-3.5 text-gray-500" />
            <span>Edit Review</span>
          </button>
        )}
      </div>

      {/* SECTION 1: REPORTER REVIEW / FEEDBACK FORM */}
      <div>
        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50/80 p-4.5 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                Reporter Quality Rating (1-5 Stars)
              </span>
              <span className="text-xs font-semibold text-blue-600">
                {activeRating} / 5 Stars
              </span>
            </div>

            {/* Interactive Star Picker */}
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  className="p-1 text-gray-300 hover:scale-110 transition duration-150 focus:outline-none"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= activeRating
                        ? 'fill-amber-400 text-amber-400 drop-shadow-xs'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs text-gray-600 font-medium ml-2 italic">
                {RATING_LABELS[activeRating]}
              </span>
            </div>

            {/* Quick Satisfaction Tags */}
            <div className="space-y-1.5 pt-1">
              <label className="block text-[11px] font-bold text-gray-700 uppercase">
                What went well with this repair?
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SATISFACTION_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reporter Name & Comments */}
            <div className="grid grid-cols-1 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Your Name (or Anonymous Display)
                </label>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="e.g. Maya P. or Neighborhood Resident"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  Resolution Comments & Feedback
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe your satisfaction with the repair quality, speed, pavement smoothness, or remaining issues..."
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Submit / Cancel Buttons */}
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-200">
              {existingFeedback && (
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:text-gray-900"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting || !comment.trim()}
                className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Saving Feedback...' : 'Submit Citizen Review'}</span>
              </button>
            </div>
          </form>
        ) : (
          /* Display Submitted Reporter Feedback */
          <div className="bg-amber-50/40 border border-amber-200/80 rounded-xl p-4.5 space-y-3">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= (existingFeedback?.rating || 5)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-900">
                  {existingFeedback?.rating}.0 / 5.0 Star Rating
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-green-100 text-green-800 border border-green-200 text-[10px]">
                  Verified Reporter Review
                </span>
              </div>

              <div className="text-[11px] text-gray-500 font-medium">
                Reviewed by <strong className="text-gray-800">{existingFeedback?.reporterName || 'Reporter'}</strong> •{' '}
                {new Date(existingFeedback?.submittedAt || Date.now()).toLocaleDateString()}
              </div>
            </div>

            {/* Review Comment */}
            <p className="text-xs text-gray-800 bg-white p-3 rounded-lg border border-amber-100 shadow-2xs italic leading-relaxed">
              "{existingFeedback?.comment}"
            </p>

            {/* Selected Tags */}
            {existingFeedback?.tags && existingFeedback.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {existingFeedback.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 bg-amber-100/70 text-amber-900 border border-amber-200 rounded text-[11px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* SECTION 2: COMMUNITY RESOLUTION QUALITY AUDIT (UPVOTE / DOWNVOTE) */}
      <div className="bg-gray-50 p-4.5 rounded-xl border border-gray-200 space-y-3.5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                Public Community Resolution Vote
              </h5>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Do you agree this infrastructure issue was properly and safely resolved?
            </p>
          </div>

          {/* Approval Ratio Badge */}
          <div className="text-right">
            <span className="text-[10px] text-gray-500 font-semibold block">Community Approval</span>
            <span className="text-sm font-bold text-green-700">
              {approvalPercent}% Approval ({totalVotes} votes)
            </span>
          </div>
        </div>

        {/* Approval Progress Bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden flex">
          <div
            className="bg-green-600 h-full transition-all duration-500"
            style={{ width: `${approvalPercent}%` }}
          ></div>
          <div
            className="bg-red-500 h-full transition-all duration-500"
            style={{ width: `${100 - approvalPercent}%` }}
          ></div>
        </div>

        {/* Voting Buttons */}
        <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            {/* Upvote Button */}
            <button
              onClick={() => handleVote('up')}
              disabled={isVoting}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-bold transition shadow-xs ${
                userVote === 'up'
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-green-50 hover:text-green-700 hover:border-green-300'
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Satisfactory Fix ({upvotes})</span>
            </button>

            {/* Downvote Button */}
            <button
              onClick={() => handleVote('down')}
              disabled={isVoting}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-bold transition shadow-xs ${
                userVote === 'down'
                  ? 'bg-red-600 text-white border-red-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-red-50 hover:text-red-700 hover:border-red-300'
              }`}
            >
              <ThumbsDown className="w-3.5 h-3.5" />
              <span>Needs Rework ({downvotes})</span>
            </button>
          </div>

          <span className="text-[11px] text-gray-500">
            {userVote ? 'Your vote is recorded. Click again to change.' : 'Cast your vote to help rate municipal repair quality.'}
          </span>
        </div>
      </div>
    </div>
  );
};
