import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


export interface ComplaintItem {
  id: string;
  department: string;
  message: string;
  status: string;
  createdAt: string;
}

interface ComplaintListProps {
  complaints: ComplaintItem[];
  showStatusControl?: boolean;
  onStatusChange?: (id: string, status: string) => void;
}

const StatusUpdater = ({
  currentStatus,
  onUpdate,
}: {
  currentStatus: string;
  onUpdate: (status: string) => void;
}) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  useEffect(() => {
    setSelectedStatus(currentStatus);
  }, [currentStatus]);

  return (
    <div className="flex gap-2 items-center">
      <Select
        value={selectedStatus}
        onValueChange={(value) => setSelectedStatus(value)}
      >
        <SelectTrigger className="h-7 w-32">
          <SelectValue placeholder="Update status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="received">Received</SelectItem>
          <SelectItem value="processing">Processing</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="sm"
        onClick={() => onUpdate(selectedStatus)}
      >
        Update
      </Button>
    </div>
  );
};

const ComplaintList = ({
  complaints: initialComplaints,
  showStatusControl = true,
  onStatusChange,
}: ComplaintListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredComplaints = initialComplaints.filter((complaint) => {
    const matchesSearch = complaint.message
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesDepartment =
      departmentFilter === "all" || complaint.department === departmentFilter;
    const matchesStatus =
      statusFilter === "all" || complaint.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "received":
        return "bg-yellow-100 text-yellow-800 rounded-full px-3 py-1 text-sm";
      case "processing":
        return "bg-blue-100 text-blue-800 rounded-full px-3 py-1 text-sm";
      case "completed":
        return "bg-green-100 text-green-800 rounded-full px-3 py-1 text-sm";
      default:
        return "bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-sm";
    }
  };

  // Export CSV
  const exportCSV = () => {
    const headers = ["ID", "Department", "Message", "Status", "Created At"];
    const rows = filteredComplaints.map((c) => [
      c.id,
      c.department,
      `"${c.message.replace(/"/g, '""')}"`, // escape quotes
      c.status,
      new Date(c.createdAt).toLocaleDateString(),
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "complaints.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export PDF 
  // Export PDF using jsPDF & autotable
  const exportPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ["ID", "Department", "Message", "Status", "Created At"];
    const tableRows = filteredComplaints.map((c) => [
      c.id,
      c.department,
      c.message,
      c.status,
      new Date(c.createdAt).toLocaleDateString(),
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.text("Complaints Report", 14, 15);
    doc.save("complaints.pdf");
  };


  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Input
            placeholder="Search complaints..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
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

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="received">Received</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Complaints */}
      {filteredComplaints.length === 0 ? (
        <div className="text-center py-10 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground">No complaints found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredComplaints.map((complaint) => (
            <Card key={complaint.id}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg capitalize">
                      {complaint.department}
                    </CardTitle>
                    <CardDescription>
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className={getStatusBadgeClass(complaint.status)}>
                      {complaint.status.charAt(0).toUpperCase() +
                        complaint.status.slice(1)}
                    </span>

                    {showStatusControl && onStatusChange && (
                      <StatusUpdater
                        currentStatus={complaint.status}
                        onUpdate={(newStatus) =>
                          onStatusChange(complaint.id, newStatus)
                        }
                      />
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p>{complaint.message}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Export Buttons */}
      <div className="flex justify-end space-x-2">
        <Button variant="outline" onClick={exportCSV}>
          Export CSV
        </Button>
        <Button variant="outline" onClick={exportPDF}>
          Export PDF
        </Button>
      </div>
    </div>
  );
};

export default ComplaintList;