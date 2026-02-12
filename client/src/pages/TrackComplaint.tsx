import { useState } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Complaint {
  id: string;
  message: string;
  department: string;
  createdAt: string;
  status: "received" | "processing" | "completed";
}

const TrackComplaint = () => {
  const [trackingId, setTrackingId] = useState("");
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [isSearched, setIsSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!trackingId) return;
    setIsSearched(false);
    setComplaint(null);
    setLoading(true);

    try {
      const response = await fetch(`https://civic-pulse.onrender.com/api/complaints/${trackingId}`);
      if (!response.ok) throw new Error("Not found");
      const data = await response.json();
      setComplaint(data);
    } catch {
      setComplaint(null);
    } finally {
      setIsSearched(true);
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "received":
        return <Badge className="bg-yellow-100 text-yellow-800 border-0">Received</Badge>;
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800 border-0">Processing</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-800 border-0">Completed</Badge>;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "received":
        return "We have received your complaint and it's under initial review.";
      case "processing":
        return "Your complaint is currently being worked on by our team.";
      case "completed":
        return "Your complaint has been resolved. Thank you for your patience.";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-civic-blue mb-2">Track Your Complaint</h1>
            <p className="text-gray-600">Enter your complaint ID to check its current status</p>
          </div>

          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex gap-2">
                <div className="relative flex-grow">
                  <Input
                    placeholder="Enter complaint ID (e.g., CP-123456)"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    className="pl-10"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                </div>
                <Button onClick={handleSearch}>Track</Button>
              </div>
            </CardContent>
          </Card>

          {loading && <p className="text-center text-gray-500">Loading...</p>}

          {isSearched && (
            <>
              {complaint ? (
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>Complaint Status</CardTitle>
                      </div>
                      {getStatusBadge(complaint.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium text-gray-900">Department</h3>
                      <p className="capitalize">{complaint.department}</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900">Complaint Message</h3>
                      <p>{complaint.message}</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900">Date Submitted</h3>
                      <p>{new Date(complaint.createdAt).toLocaleDateString()}</p>
                    </div>

                    <div className="rounded-lg bg-blue-50 p-4">
                      <h3 className="font-medium text-blue-800">Status Update</h3>
                      <p className="text-blue-700 mt-1">{getStatusText(complaint.status)}</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-8 bg-white rounded-lg shadow">
                  <h2 className="text-xl font-semibold text-red-500 mb-2">Complaint Not Found</h2>
                  <p className="text-gray-600">
                    No complaint found with ID: <span className="font-mono">{trackingId}</span>
                  </p>
                  <p className="text-gray-600 mt-2">
                    Please double-check your complaint ID and try again.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default TrackComplaint;