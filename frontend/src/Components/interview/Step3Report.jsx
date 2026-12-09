import { motion } from "motion/react";
import {
  FiArrowLeft,
  FiAward,
  FiCheck,
  FiTarget,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import DownlodeBtn from "../Resume/DownlodeBtn";
import { useRef } from "react";

const Step3Report = ({ user, setUser, report }) => {
  const navigate = useNavigate();
  const ReportRef = useRef(null);
  console.log(report)

  if (!report) {
    return (
      <div className="min-h-screen bg-zinc-100 flex items-center justify-center p-5">
        <div className="rounded-2xl bg-white border border-black/10 px-8 py-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-zinc-900">
            Report not available
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            We couldn't find your interview report.
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm text-white hover:bg-zinc-800 transition"
          >
            <FiArrowLeft size={15} />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const questions = report.questions ?? [];
  const strengths = report.strengths ?? [];
  const weaknesses = report.weaknesses ?? [];
  const recommendations = report.recommendations ?? [];

  return (
    <div className="min-h-screen bg-zinc-100 p-3 sm:p-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto w-full max-w-5xl overflow-hidden rounded-[24px] border border-black/10 bg-gray-50 shadow-sm"
      >
        {/* ================= HEADER ================= */}
        <div className="border-b border-black/10 px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Left Side */}
            <div>
              <button
                onClick={() => navigate("/dashboard")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/20 bg-black px-3 py-1.5 text-white transition hover:bg-zinc-800"
              >
                <FiArrowLeft size={14} />

                <span className="text-xs">Back</span>
              </button>

              <h1 className="mt-3 text-2xl font-bold text-black sm:text-3xl">
                Interview Report
              </h1>

              <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                AI Generated Performance Analysis
              </p>
            </div>

            {/* Right Side */}
            <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
              <div className="flex items-center gap-2 rounded-xl bg-black px-3 py-2">
                <FiAward
                  className="text-yellow-400"
                  size={16}
                />

                <span className="text-xs text-white sm:text-sm">
                  Completed
                </span>
              </div>

              <DownlodeBtn
                user={user}
                setUser={setUser}
                docRef={ReportRef}
              />
            </div>
          </div>
        </div>

        {/* ================= REPORT CONTENT ================= */}
        <div
          ref={ReportRef}
          className="p-5 sm:p-8"
        >
          {/* ================= SCORE CARDS ================= */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Overall Score */}
            <div className="rounded-2xl border border-white/10 bg-[#17181E] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
                <FiTarget size={18} />
              </div>

              <p className="mt-5 text-xs text-zinc-500">
                Overall Score
              </p>

              <h2 className="mt-2 text-4xl font-bold text-white">
                {report.overallScore ?? 0}

                <span className="text-lg text-zinc-500">
                  /100
                </span>
              </h2>
            </div>

            {/* Questions */}
            <div className="rounded-2xl border border-white/10 bg-[#17181E] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
                <FiTrendingUp size={18} />
              </div>

              <p className="mt-5 text-xs text-zinc-500">
                Questions
              </p>

              <h2 className="mt-2 text-4xl font-bold text-white">
                {questions.length}
              </h2>
            </div>

            {/* Status */}
            <div className="rounded-2xl border border-white/10 bg-[#17181E] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black">
                <FiAward size={18} />
              </div>

              <p className="mt-5 text-xs text-zinc-500">
                Status
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Completed
              </h2>
            </div>
          </div>

          {/* ================= SUMMARY ================= */}
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#17181E] p-6">
            <h3 className="text-lg font-semibold text-white">
              Interview Summary
            </h3>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              {report.summary || "No summary available."}
            </p>
          </div>

          {/* ================= STRENGTH + WEAKNESS ================= */}
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {/* Strengths */}
            <div className="rounded-2xl border border-green-500/20 bg-[#17181E] p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500 text-black">
                  <FiTrendingUp size={16} />
                </div>

                <h2 className="text-lg font-semibold text-white">
                  Strengths
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                {strengths.length > 0 ? (
                  strengths.map((strength, index) => (
                    <div
                      key={`${strength}-${index}`}
                      className="flex items-start gap-3 rounded-xl border border-green-500/10 bg-green-500/5 p-3.5"
                    >
                      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-black">
                        <FiCheck size={15} />
                      </div>

                      <p className="text-xs leading-6 text-zinc-300">
                        {strength}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-zinc-500">
                    No strengths available.
                  </p>
                )}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="rounded-2xl border border-red-500/20 bg-[#17181E] p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-black">
                  <FiX size={16} />
                </div>

                <h2 className="text-lg font-semibold text-white">
                  Areas to Improve
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                {weaknesses.length > 0 ? (
                  weaknesses.map((weakness, index) => (
                    <div
                      key={`${weakness}-${index}`}
                      className="flex items-start gap-3 rounded-xl border border-red-500/10 bg-red-500/5 p-3.5"
                    >
                      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-black">
                        !
                      </div>

                      <p className="text-xs leading-6 text-zinc-300">
                        {weakness}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-zinc-500">
                    No weaknesses found.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ================= RECOMMENDATIONS ================= */}
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#17181E] p-6">
            <h3 className="text-lg font-semibold text-white">
              Recommendations
              {console.log(recommendations.length)}
            </h3>

            <div className="mt-5 space-y-3">
              {recommendations.length > 0 ? (
                recommendations.map((recommendation, index) => (
                  
                  <div
                    key={index}
                    className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-black">
                      {index + 1}
                    </div>

                    <p className="text-sm leading-6 text-zinc-300">
                      {recommendation}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-zinc-500">
                  No recommendations available.
                </p>
              )}
            </div>
          </div>

          {/* ================= QUESTION ANALYSIS ================= */}
          <div className="mt-8">
            <h3 className="mb-5 text-xl font-bold text-black">
              Question Wise Analysis
            </h3>

            <div className="space-y-5">
              {questions.length > 0 ? (
                questions.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-[#17181E] p-5 sm:p-6"
                  >
                    {/* Question */}
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-zinc-500">
                        Question {idx + 1}
                      </span>

                      <h4 className="mt-2.5 text-base font-semibold leading-7 text-white">
                        {item.question || "Question unavailable"}
                      </h4>
                    </div>

                    {/* Answer */}
                    <div className="mt-6">
                      <p className="text-[11px] uppercase tracking-widest text-zinc-500">
                        Your Answer
                      </p>

                      <p className="mt-2.5 text-sm leading-6 text-zinc-300">
                        {item.userAnswer || "No answer submitted"}
                      </p>
                    </div>

                    {/* Scores */}
                    <div className="mt-6 grid grid-cols-2 gap-3.5 md:grid-cols-4">
                      {/* Score */}
                      <div className="rounded-xl bg-black/20 p-3.5">
                        <p className="text-xs text-zinc-500">
                          Score
                        </p>

                        <h5 className="mt-2 text-xl font-bold text-white">
                          {item.feedback?.score ?? 0}
                        </h5>
                      </div>

                      {/* Clarity */}
                      <div className="rounded-xl bg-black/20 p-3.5">
                        <p className="text-xs text-zinc-500">
                          Clarity
                        </p>

                        <h5 className="mt-2 text-xl font-bold text-white">
                          {item.feedback?.clarity ?? 0}
                        </h5>
                      </div>

                      {/* Relevance */}
                      <div className="rounded-xl bg-black/20 p-3.5">
                        <p className="text-xs text-zinc-500">
                          Relevance
                        </p>

                        <h5 className="mt-2 text-xl font-bold text-white">
                          {item.feedback?.relevance ?? 0}
                        </h5>
                      </div>

                      {/* Communication */}
                      <div className="rounded-xl bg-black/20 p-3.5">
                        <p className="text-xs text-zinc-500">
                          Communication
                        </p>

                        <h5 className="mt-2 text-xl font-bold text-white">
                          {item.feedback?.communication ?? 0}
                        </h5>
                      </div>
                    </div>

                    {/* AI Feedback */}
                    <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                      <p className="text-[11px] uppercase tracking-widest text-green-500">
                        AI Feedback
                      </p>

                      <p className="mt-2.5 text-sm leading-6 text-zinc-300">
                        {item.feedback?.feedback ||
                          "No feedback available"}
                      </p>
                    </div>

                    {/* Suggested Improvements */}
                    {item.feedback?.improvements?.length > 0 && (
                      <div className="mt-6">
                        <h5 className="text-sm font-semibold text-white">
                          Suggested Improvements
                        </h5>

                        <div className="mt-3.5 space-y-2.5">
                          {item.feedback.improvements.map(
                            (improvement, improvementIndex) => (
                              <div
                                key={improvementIndex}
                                className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3.5"
                              >
                                <span className="text-zinc-500">
                                  •
                                </span>

                                <p className="text-sm leading-6 text-zinc-300">
                                  {improvement}
                                </p>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-black/10 bg-white p-8 text-center">
                  <p className="text-sm text-zinc-500">
                    No question analysis available.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Step3Report;