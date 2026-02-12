import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Feedback = {
  _id: string;
  department: string;
  message: string;
  sentiment: string;
  sentimentScore: number;
  createdAt: string;
};

const UserFeedbacksPage = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("https://civic-pulse.onrender.com/api/feedback/user", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch feedbacks");
        const data = await response.json();
        setFeedbacks(data);
      } catch (error) {
        console.error("Error fetching feedbacks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  // Optional: Display badge based on sentiment
  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case "positive":
        return <Badge className="bg-green-100 text-green-800 border-0">Positive</Badge>;
      case "negative":
        return <Badge className="bg-red-100 text-red-800 border-0">Negative</Badge>;
      case "neutral":
        return <Badge className="bg-gray-100 text-gray-800 border-0">Neutral</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 border-0">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-10 max-w-4xl">
        <h1 className="text-3xl font-bold text-civic-blue mb-6">Your Feedbacks</h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading your feedbacks...</p>
        ) : feedbacks.length === 0 ? (
          <p className="text-center text-gray-500">You have not submitted any feedbacks yet.</p>
        ) : (
          <div className="grid gap-6">
            {feedbacks.map((feedback) => (
              <Card key={feedback._id}>
                <CardHeader className="flex flex-row justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Feedback ID: {feedback._id}</CardTitle>
                    <CardDescription className="capitalize">
                      Department: {feedback.department}
                    </CardDescription>
                  </div>
                  {getSentimentBadge(feedback.sentiment)}
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-gray-700">{feedback.message}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Submitted on {new Date(feedback.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-sm font-semibold text-gray-700">
                      Sentiment Score: {feedback.sentimentScore.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default UserFeedbacksPage;