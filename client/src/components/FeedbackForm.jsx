import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import DepartmentSelector from "./DepartmentSelector";
import { useToast } from "@/components/ui/use-toast";
// Mock departments data
const departments = [
    { id: "police", name: "Police Department" },
    { id: "municipal", name: "Municipal Corporation" },
    { id: "water", name: "Water Department" },
    { id: "electricity", name: "Electricity Department" },
    { id: "transportation", name: "Public Transportation" },
    { id: "health", name: "Public Health Services" },
    { id: "education", name: "Education Department" },
];
const FeedbackForm = () => {
    const { toast } = useToast();
    const [department, setDepartment] = useState("");
    const [feedback, setFeedback] = useState("");
    const [type, setType] = useState("feedback");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!department || !feedback.trim()) {
            toast({
                title: "Validation Error",
                description: "Please select a department and provide feedback.",
                variant: "destructive",
            });
            return;
        }
        setIsSubmitting(true);
        try {
            const token = localStorage.getItem("token");
            if (!token)
                return;
            const endpoint = type === "complaint" ? "https://civic-pulse.onrender.com/api/complaints" : "https://civic-pulse.onrender.com/api/feedback";
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    department,
                    message: feedback,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "Failed to submit");
            }
            const id = type === "complaint" ? data?.complaint?._id : data?.feedback?._id;
            toast({
                title: `${type === "complaint" ? "Complaint" : "Feedback"} Submitted`,
                description: type === "complaint"
                    ? `Your complaint ID is ${id}. Please save it for future tracking.`
                    : "Thank you for your feedback!",
            });
            // Reset form
            setDepartment("");
            setFeedback("");
            setType("feedback");
        }
        catch (error) {
            console.error(error);
            toast({
                title: "Submission Failed",
                description: error.message || "Something went wrong",
                variant: "destructive",
            });
        }
        finally {
            setIsSubmitting(false);
        }
    };
    return (<Card className="w-full shadow-md">
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="text-2xl text-civic-blue">
            Submit {type === "complaint" ? "Complaint" : "Feedback"}
          </CardTitle>
          <CardDescription>
            Share your experience with public services to help improve them
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Submission Type</Label>
            <RadioGroup defaultValue="feedback" value={type} onValueChange={setType} className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="feedback" id="feedback"/>
                <Label htmlFor="feedback" className="cursor-pointer">Feedback</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="complaint" id="complaint"/>
                <Label htmlFor="complaint" className="cursor-pointer">Complaint</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <DepartmentSelector departments={departments} value={department} onChange={setDepartment}/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="feedback">{type === "complaint" ? "Your Complaint" : "Your Feedback"}</Label>
            <Textarea id="feedback" placeholder={type === "complaint"
            ? "Please describe your complaint in detail..."
            : "Please share your experience or suggestions..."} className="min-h-32 resize-none" value={feedback} onChange={(e) => setFeedback(e.target.value)}/>
          </div>
          {type === "complaint" && (<div className="p-3 bg-amber-50 rounded-md border border-amber-200">
              <p className="text-sm text-amber-800">
                Your complaint will be assigned a unique tracking ID upon submission. You can use this ID to check the status of your complaint.
              </p>
            </div>)}
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full bg-civic-blue hover:bg-civic-blue/90" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : `Submit ${type === "complaint" ? "Complaint" : "Feedback"}`}
          </Button>
        </CardFooter>
      </form>
    </Card>);
};
export default FeedbackForm;
