"use client";

import { useState, useCallback, use } from "react";
import Link from "next/link";
import { categories, initialLeaders, type Category, type Leader, VOTE_COST } from "@/data/leaders";

type SortBy = "votes" | "name";

interface PaymentModalProps {
  leader: Leader;
  onConfirm: () => void;
  onCancel: () => void;
  isProcessing: boolean;
}

function PaymentModal({ leader, onConfirm, onCancel, isProcessing }: PaymentModalProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [step, setStep] = useState<"phone" | "processing" | "success">("phone");

  const handlePay = () => {
    if (!phoneNumber.match(/^07\d{8}$/) && !phoneNumber.match(/^\+254\d{9}$/)) {
      alert("Please enter a valid M-Pesa phone number (e.g. 0712345678)");
      return;
    }
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(() => {
        onConfirm();
      }, 1500);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-slide-up">
        {step === "phone" && (
          <>
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white text-center">
              <div className="text-4xl mb-2">📱</div>
              <h3 className="text-xl font-bold">M-Pesa Payment</h3>
              <p className="text-green-100 text-sm mt-1">You are voting for {leader.name}</p>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center text-sm text-gray-500 mb-1">
                  <span>Leader</span>
                  <span className="font-semibold text-gray-900">{leader.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500 mb-1">
                  <span>Party</span>
                  <span className="font-semibold text-gray-900">{leader.party}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Amount</span>
                  <span className="font-bold text-green-600 text-lg">KES {VOTE_COST}.00</span>
                </div>
              </div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                M-Pesa Phone Number
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="0712345678"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-lg focus:border-green-500 focus:ring-0 outline-none transition-colors mb-4"
              />
              <div className="flex gap-3">
                <button
                  onClick={onCancel}
                  className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePay}
                  disabled={isProcessing}
                  className="flex-1 px-4 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors animate-pulse-glow"
                >
                  Pay KES 10
                </button>
              </div>
            </div>
          </>
        )}

        {step === "processing" && (
          <div className="p-12 text-center">
            <div className="w-20 h-20 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-6" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Processing Payment...</h3>
            <p className="text-gray-500 text-sm">
              Please check your phone for the M-Pesa prompt.
              <br />
              Enter your PIN to complete the payment.
            </p>
          </div>
        )}

        {step === "success" && (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">✅</span>
            </div>
            <h3 className="text-xl font-bold text-green-700 mb-2">Payment Successful!</h3>
            <p className="text-gray-500 text-sm">
              Your vote for <strong>{leader.name}</strong> has been recorded.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

interface VoteConfirmationProps {
  leader: Leader;
  onClose: () => void;
}

function VoteConfirmation({ leader, onClose }: VoteConfirmationProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center animate-slide-up">
        <div className="relative mb-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="confetti-piece absolute left-1/2 top-1/2 w-3 h-3 rounded-full"
              style={{
                backgroundColor: ["#ef4444", "#22c55e", "#3b82f6", "#eab308"][i % 4],
                animationDelay: `${i * 0.1}s`,
                transform: `rotate(${i * 45}deg)`,
              }}
            />
          ))}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <span className="text-4xl">🎉</span>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Vote Recorded!</h3>
        <p className="text-gray-500 mb-4">
          You successfully voted for <strong className="text-green-700">{leader.name}</strong>
        </p>
        <div className="bg-green-50 rounded-xl p-4 mb-6">
          <div className="text-sm text-gray-500">Current Vote Count</div>
          <div className="text-3xl font-extrabold text-green-700">{leader.votes.toLocaleString()}</div>
        </div>
        <button
          onClick={onClose}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
        >
          Continue Voting
        </button>
      </div>
    </div>
  );
}

export default function VotePage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const categoryId = category as Category;
  const categoryInfo = categories.find((c) => c.id === categoryId);

  const [leaders, setLeaders] = useState<Leader[]>(initialLeaders[categoryId] || []);
  const [sortBy, setSortBy] = useState<SortBy>("votes");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [confirmedLeader, setConfirmedLeader] = useState<Leader | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [totalSpent, setTotalSpent] = useState(0);
  const [totalVotesCast, setTotalVotesCast] = useState(0);

  const handleVote = useCallback((leader: Leader) => {
    setSelectedLeader(leader);
  }, []);

  const handleConfirmVote = useCallback(() => {
    if (!selectedLeader) return;
    setIsProcessing(true);

    setTimeout(() => {
      setLeaders((prev) =>
        prev.map((l) =>
          l.id === selectedLeader.id ? { ...l, votes: l.votes + 1 } : l
        )
      );
      setTotalSpent((prev) => prev + VOTE_COST);
      setTotalVotesCast((prev) => prev + 1);
      setIsProcessing(false);
      setSelectedLeader(null);
      setConfirmedLeader({ ...selectedLeader, votes: selectedLeader.votes + 1 });
    }, 500);
  }, [selectedLeader]);

  const filteredLeaders = leaders
    .filter(
      (l) =>
        l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.party.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.county.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => (sortBy === "votes" ? b.votes - a.votes : a.name.localeCompare(b.name)));

  const maxVotes = Math.max(...leaders.map((l) => l.votes));

  if (!categoryInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Category Not Found</h1>
          <Link href="/" className="text-green-600 font-semibold hover:underline">
            ← Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className={`bg-gradient-to-br ${categoryInfo.color} text-white`}>
        <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="text-5xl">{categoryInfo.icon}</span>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold">{categoryInfo.title}</h1>
              <p className="text-white/80 mt-1">{categoryInfo.description}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="text-white/70 text-xs font-medium">Your Votes</div>
              <div className="text-2xl font-extrabold">{totalVotesCast}</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="text-white/70 text-xs font-medium">Total Spent</div>
              <div className="text-2xl font-extrabold">KES {totalSpent.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full sm:w-80">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, party, or county..."
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 outline-none transition-colors text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy("votes")}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                sortBy === "votes"
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:border-green-300"
              }`}
            >
              By Votes
            </button>
            <button
              onClick={() => setSortBy("name")}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                sortBy === "name"
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:border-green-300"
              }`}
            >
              By Name
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {filteredLeaders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg">No leaders found matching your search.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLeaders.map((leader, index) => {
              const votePercentage = maxVotes > 0 ? (leader.votes / maxVotes) * 100 : 0;
              return (
                <div
                  key={leader.id}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-3xl flex-shrink-0">
                        {leader.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 truncate">{leader.name}</h3>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-blue-100 text-blue-700">
                            {leader.party}
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
                            {leader.county}
                          </span>
                        </div>
                        {leader.constituency && (
                          <p className="text-xs text-gray-400 mt-1">📍 {leader.constituency}</p>
                        )}
                        {leader.ward && (
                          <p className="text-xs text-gray-400 mt-1">📍 {leader.ward}</p>
                        )}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between items-center text-sm mb-1">
                        <span className="text-gray-500">Votes</span>
                        <span className="font-bold text-gray-900">{leader.votes.toLocaleString()}</span>
                      </div>
                      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${votePercentage}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => handleVote(leader)}
                      disabled={isProcessing}
                      className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-green-700 transition-all duration-300 hover:shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      🗳️ Vote for {leader.name.split(" ")[0]}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedLeader && (
        <PaymentModal
          leader={selectedLeader}
          onConfirm={handleConfirmVote}
          onCancel={() => setSelectedLeader(null)}
          isProcessing={isProcessing}
        />
      )}

      {confirmedLeader && (
        <VoteConfirmation
          leader={confirmedLeader}
          onClose={() => setConfirmedLeader(null)}
        />
      )}
    </div>
  );
}
