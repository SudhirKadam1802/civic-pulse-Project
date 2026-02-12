
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from "recharts";

interface FeedbackData {
  department: string;
  count: number;
}

interface FeedbackBarChartProps {
  data: FeedbackData[];
}

const COLORS = [
  "#3B82F6", // blue
  "#10B981", // green
  "#6366F1", // indigo
  "#8B5CF6", // violet
  "#EC4899", // pink
];

const FeedbackBarChart = ({ data }: FeedbackBarChartProps) => {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="department" />
          <YAxis />
          <Tooltip 
            formatter={(value) => [`${value} feedbacks`, 'Count']}
            labelFormatter={(label) => `Department: ${label}`}
          />
          <Legend />
          <Bar dataKey="count" name="Feedback Count">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FeedbackBarChart;
