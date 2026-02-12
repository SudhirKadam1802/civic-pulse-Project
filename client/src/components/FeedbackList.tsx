import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export interface FeedbackItem {
  id: string;
  department: string;
  message: string;
  sentiment: "positive" | "neutral" | "negative";
  sentimentScore: number;
  createdAt: string;
}

interface FeedbackListProps {
  feedbacks: FeedbackItem[];
}

const FeedbackList = ({ feedbacks: initialFeedbacks }: FeedbackListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [sentimentFilter, setSentimentFilter] = useState("all");

  const filteredFeedbacks = initialFeedbacks.filter((feedback) => {
    const matchesSearch = feedback.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === "all" || feedback.department === departmentFilter;
    const matchesSentiment = sentimentFilter === "all" || feedback.sentiment === sentimentFilter;
    return matchesSearch && matchesDepartment && matchesSentiment;
  });

  const getSentimentBadgeClass = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800 rounded-full px-3 py-1 text-sm";
      case "neutral":
        return "bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-sm";
      case "negative":
        return "bg-red-100 text-red-800 rounded-full px-3 py-1 text-sm";
      default:
        return "";
    }
  };

  // ✅ Export to CSV
  const exportCSV = () => {
    const headers = ["ID", "Department", "Message", "Sentiment", "Score", "Created At"];
    const rows = filteredFeedbacks.map((f) => [
      f.id,
      f.department,
      `"${f.message.replace(/"/g, '""')}"`, // Escape quotes
      f.sentiment,
      f.sentimentScore.toString(),
      new Date(f.createdAt).toLocaleDateString(),
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "feedback.csv";
    link.click();
  };

  // ✅ Export to PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ["ID", "Department", "Message", "Sentiment", "Score", "Created At"];
    const tableRows = filteredFeedbacks.map((f) => [
      f.id,
      f.department,
      f.message,
      f.sentiment,
      f.sentimentScore.toString(),
      new Date(f.createdAt).toLocaleDateString(),
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.text("Feedback Report", 14, 15);
    doc.save("feedback.pdf");
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Input
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        </div>

        <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="police">Police Department</SelectItem>
            <SelectItem value="municipal">Municipal Corporation</SelectItem>
            <SelectItem value="water">Water Department</SelectItem>
            <SelectItem value="electricity">Electricity Department</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by sentiment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sentiments</SelectItem>
            <SelectItem value="positive">Positive</SelectItem>
            <SelectItem value="neutral">Neutral</SelectItem>
            <SelectItem value="negative">Negative</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Feedback list */}
      {filteredFeedbacks.length === 0 && (
        <div className="text-center py-10 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground">No feedback found</p>
        </div>
      )}

      <div className="space-y-4">
        {filteredFeedbacks.map((feedback) => (
          <Card key={feedback.id}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg capitalize">{feedback.department}</CardTitle>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    {new Date(feedback.createdAt).toLocaleDateString()}
                  </CardDescription>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={getSentimentBadgeClass(feedback.sentiment)}>
                    {feedback.sentiment.charAt(0).toUpperCase() + feedback.sentiment.slice(1)}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p>{feedback.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Export Buttons */}
      <div className="flex justify-end space-x-2">
        <Button variant="outline" onClick={exportCSV}>Export CSV</Button>
        <Button variant="outline" onClick={exportPDF}>Export PDF</Button>
      </div>
    </div>
  );
};

export default FeedbackList;