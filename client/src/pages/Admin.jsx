import { useState, useEffect } from "react";
import Header from "@/components/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import FeedbackList from "@/components/FeedbackList";
import ComplaintList from "@/components/ComplaintList";
import SentimentPieChart from "@/components/charts/SentimentPieChart";
import FeedbackBarChart from "@/components/charts/FeedbackBarChart";
import SentimentTrendChart from "@/components/charts/SentimentTrendChart";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
const Admin = () => {
    const { toast } = useToast();
    const userType = localStorage.getItem('role');
    useEffect(() => {
        if (userType !== "admin") {
            window.location.href = "/";
        }
    }, [userType]);
    const [feedbacks, setFeedbacks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sentimentData, setSentimentData] = useState([]);
    const [departmentData, setDepartmentData] = useState([]);
    const [trendData, setTrendData] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [totalComplaints, setTotalComplaints] = useState(0);
    const [stats, setStats] = useState({
        totalFeedback: 0,
        departments: 0,
        averageSentiment: 0,
    });
    useEffect(() => {
        const fetchFeedbackData = async () => {
            try {
                const response = await fetch("https://civic-pulse.onrender.com/api/feedback");
                const data = await response.json();
                const feedbacksRaw = data.feedbacks;
                const formattedFeedbacks = feedbacksRaw.map((item) => ({
                    id: item._id,
                    department: item.department,
                    message: item.message,
                    sentiment: item.sentiment,
                    sentimentScore: item.sentimentScore,
                    createdAt: item.createdAt
                }));
                setFeedbacks(formattedFeedbacks);
                // === Sentiment Breakdown ===
                const sentimentCount = { positive: 0, neutral: 0, negative: 0 };
                feedbacksRaw.forEach((f) => {
                    sentimentCount[f.sentiment]++;
                });
                const sentimentData = [
                    { name: "Positive", value: sentimentCount.positive },
                    { name: "Neutral", value: sentimentCount.neutral },
                    { name: "Negative", value: sentimentCount.negative },
                ];
                setSentimentData(sentimentData);
                // === Department Breakdown ===
                const departmentMap = new Map();
                feedbacksRaw.forEach((f) => {
                    departmentMap.set(f.department, (departmentMap.get(f.department) || 0) + 1);
                });
                const departmentData = Array.from(departmentMap).map(([department, count]) => ({
                    department,
                    count,
                }));
                setDepartmentData(departmentData);
                // === Trend Data (Month-wise Sentiment Distribution) ===
                const monthlyStats = new Map();
                feedbacksRaw.forEach((f) => {
                    const month = new Date(f.createdAt).toLocaleString("default", { month: "short" });
                    if (!monthlyStats.has(month)) {
                        monthlyStats.set(month, { positive: 0, neutral: 0, negative: 0 });
                    }
                    monthlyStats.get(month)[f.sentiment]++;
                });
                const trendData = Array.from(monthlyStats).map(([month, values]) => ({
                    date: month,
                    ...values,
                }));
                setTrendData(trendData);
                // === Stats (cards) ===
                const departmentsSet = new Set(feedbacksRaw.map((f) => f.department));
                const validScores = feedbacksRaw
                    .map((f) => f.sentimentScore)
                    .filter((score) => typeof score === "number" && !isNaN(score))
                    .map((score) => ((score + 2) / 4) * 100); // Normalize to 0–100
                const avgScore = validScores.length > 0
                    ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length)
                    : 0;
                setStats({
                    totalFeedback: feedbacksRaw.length,
                    departments: departmentsSet.size,
                    averageSentiment: avgScore
                });
            }
            catch (error) {
                console.error("Failed to fetch feedbacks:", error);
            }
            finally {
                setIsLoading(false);
            }
        };
        const fetchComplaintsData = async () => {
            try {
                const response = await fetch("https://civic-pulse.onrender.com/api/complaints");
                const data = await response.json();
                const complaintsRaw = data;
                // === Format for list display ===
                const formattedComplaints = complaintsRaw.map((item) => ({
                    id: item._id,
                    department: item.department,
                    message: item.message,
                    status: item.status,
                    createdAt: item.createdAt,
                }));
                setComplaints(formattedComplaints);
                setTotalComplaints(complaintsRaw.length);
            }
            catch (error) {
                console.error("Failed to fetch complaints:", error);
            }
            finally {
                setIsLoading(false);
            }
        };
        fetchFeedbackData();
        fetchComplaintsData();
    }, []);
    const handleStatusChange = async (id, status) => {
        try {
            // Call your backend API to update complaint status
            const token = localStorage.getItem("token");
            if (!token)
                throw new Error("Authentication token missing");
            const response = await fetch(`https://civic-pulse.onrender.com/api/complaints/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ status }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Failed to update status");
            }
            // Update state only after success
            setComplaints((prev) => prev.map((complaint) => complaint.id === id ? { ...complaint, status } : complaint));
            toast({
                title: "Status Updated",
                description: `Complaint status updated to "${status}".`
            });
        }
        catch (error) {
            toast({
                title: "Update Failed",
                description: error.message || "Unable to update complaint status.",
                variant: "destructive",
            });
        }
    };
    // Function to calculate sentiment color
    const getSentimentColor = (score) => {
        if (score >= 70)
            return "text-green-600";
        if (score >= 40)
            return "text-amber-500";
        return "text-rose-500";
    };
    return (<div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <div className="flex items-center space-x-2 mt-2 md:mt-0">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1">
                Admin Access
              </Badge>
              <span className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Total Feedback</CardTitle>
                <CardDescription>All time submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">{stats.totalFeedback}</p>
                <div className="text-sm text-gray-500 mt-2">From all departments</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Departments</CardTitle>
                <CardDescription>Active services</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">{stats.departments}</p>
                <div className="text-sm text-gray-500 mt-2">Receiving feedback</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Sentiment Score</CardTitle>
                <CardDescription>Average rating</CardDescription>
              </CardHeader>
              <CardContent>
                <p className={`text-4xl font-bold ${getSentimentColor(stats.averageSentiment)}`}>
                  {stats.averageSentiment}%
                </p>
                <div className="text-sm text-gray-500 mt-2">Overall public sentiment</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Total Complaints</CardTitle>
                <CardDescription>Requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-amber-500">{totalComplaints}</p>
                <div className="text-sm text-gray-500 mt-2">Complaints</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="feedback" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-4">
              <TabsTrigger value="feedback">Feedback List</TabsTrigger>
              <TabsTrigger value="complaints">Complaints</TabsTrigger>
              <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
              <TabsTrigger value="departments">Departments</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="feedback" className="p-4 bg-white rounded-lg shadow">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Recent Feedback</h2>
              </div>

              {isLoading ? (<p className="text-center py-8">Loading feedback data...</p>) : (<FeedbackList feedbacks={feedbacks}/>)}
            </TabsContent>

            <TabsContent value="complaints" className="p-4 bg-white rounded-lg shadow">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Complaints Management</h2>
                <div className="flex space-x-2">
                </div>
              </div>

              {isLoading ? (<p className="text-center py-8">Loading complaints data...</p>) : (<ComplaintList complaints={complaints} showStatusControl={true} onStatusChange={handleStatusChange}/>)}
            </TabsContent>

            <TabsContent value="sentiment" className="p-4 bg-white rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Sentiment Distribution</h2>
              <p className="text-gray-600 mb-4">
                Overall sentiment analysis of feedback across all departments.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <SentimentPieChart data={sentimentData}/>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="departments" className="p-4 bg-white rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Feedback by Department</h2>
              <p className="text-gray-600 mb-4">
                Distribution of feedback submissions across different public departments.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <FeedbackBarChart data={departmentData}/>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trends" className="p-4 bg-white rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Sentiment Trends</h2>
              <p className="text-gray-600 mb-4">
                Monthly trends of positive, neutral, and negative sentiment across all departments.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <SentimentTrendChart data={trendData}/>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© {new Date().getFullYear()} Civic Pulse Admin Panel. All rights reserved.</p>
        </div>
      </footer>
    </div>);
};
export default Admin;
