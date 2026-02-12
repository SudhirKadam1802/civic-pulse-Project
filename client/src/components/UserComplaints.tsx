import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


const UserComplaintsPage = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const token = localStorage.getItem("token"); 

                const response = await fetch("https://civic-pulse.onrender.com/api/complaints/user", {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) throw new Error("Failed to fetch complaints");
                const data = await response.json();
                setComplaints(data);
            } catch (error) {
                console.error("Error fetching complaints:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchComplaints();
    }, []);


    const getStatusBadge = (status: string) => {
        switch (status) {
            case "received":
                return <Badge className="bg-yellow-100 text-yellow-800 border-0">Received</Badge>;
            case "processing":
                return <Badge className="bg-blue-100 text-blue-800 border-0">Processing</Badge>;
            case "completed":
                return <Badge className="bg-green-100 text-green-800 border-0">Completed</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-800 border-0">Unknown</Badge>;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <main className="container mx-auto px-4 py-10 max-w-4xl">
                <h1 className="text-3xl font-bold text-civic-blue mb-6">Your Complaints</h1>

                {loading ? (
                    <p className="text-center text-gray-500">Loading your complaints...</p>
                ) : complaints.length === 0 ? (
                    <p className="text-center text-gray-500">You have not submitted any complaints yet.</p>
                ) : (
                    <div className="grid gap-6">
                        {complaints.map((complaint) => (
                            <Card key={complaint._id}>
                                <CardHeader className="flex flex-row justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg">Complaint ID: {complaint._id}</CardTitle>
                                        <CardDescription className="capitalize">
                                            Department: {complaint.department}
                                        </CardDescription>
                                    </div>
                                    {getStatusBadge(complaint.status)}
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div>
                                        <p className="text-gray-700">{complaint.message}</p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-500">
                                            Submitted on {new Date(complaint.createdAt).toLocaleDateString()}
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

export default UserComplaintsPage;